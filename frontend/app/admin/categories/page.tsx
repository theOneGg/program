'use client';

import { Table, Button, Modal, Form, Input, message, Space, Upload, Select, Card, Row, Col, Statistic, DatePicker, Progress, Dropdown } from 'antd';
import { useState } from 'react';
import styles from './categories.module.css';
import { ArrowUpOutlined, ArrowDownOutlined, PlusOutlined, ExportOutlined, UploadOutlined, DownloadOutlined, HistoryOutlined, MoreOutlined } from '@ant-design/icons';
import * as XLSX from 'xlsx';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { Pie } from '@ant-design/plots';
import { OperationLog } from './types';
import { CategoryPermission } from '@/components/auth/CategoryPermission';
import { ExportModal } from './components/ExportModal';
import { HistoryModal } from './components/HistoryModal';
import { StatsModal } from './components/StatsModal';
import { BatchActionModal } from './components/BatchActionModal';

dayjs.extend(isBetween);

const { RangePicker } = DatePicker;

interface CategoryStats {
  productCount: number;
  salesCount: number;
  salesAmount: number;
}

interface Category {
  id: number;
  name: string;
  description?: string;
  status: 'active' | 'inactive';
  createTime: string;
  sort: number;
  icon?: string;
  stats?: CategoryStats;
  parentId?: number;
  children?: Category[];
  level: number;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: '手机数码',
      description: '手机、平板、笔记本等数码产品',
      status: 'active',
      createTime: '2024-03-20 10:00:00',
      sort: 1,
      level: 1
    },
    {
      id: 2,
      name: '家用电器',
      description: '冰箱、洗衣机、空调等家电产品',
      status: 'active',
      createTime: '2024-03-20 11:00:00',
      sort: 2,
      level: 1
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form] = Form.useForm();
  const [sortOrder, setSortOrder] = useState<number[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null]>([null, null]);
  const [logs, setLogs] = useState<OperationLog[]>([]);
  const [isLogModalVisible, setIsLogModalVisible] = useState(false);
  const [isExportModalVisible, setIsExportModalVisible] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [isHistoryModalVisible, setIsHistoryModalVisible] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(0);
  const [isStatsModalVisible, setIsStatsModalVisible] = useState(false);
  const [isBatchActionModalVisible, setIsBatchActionModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleSubmit = async (values: any) => {
    try {
      const errors = validateCategory(values);
      if (errors.length > 0) {
        Modal.error({
          title: '验证失败',
          content: (
            <ul>
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          )
        });
        return;
      }
      
      setLoading(true);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));

      if (editingCategory) {
        // 编辑现有分类
        const newCategories = categories.map(cat => {
          if (cat.id === editingCategory.id) {
            return {
              ...cat,
              ...values
            };
          }
          return cat;
        });
        setCategories(newCategories);
        message.success('编辑成功');
      } else {
        // 添加新分类
        const newCategory = {
          id: categories.length + 1,
          ...values,
          status: 'inactive' as const,
          createTime: new Date().toISOString(),
          sort: categories.length + 1,
          level: values.parentId ? 2 : 1
        };
        setCategories([...categories, newCategory]);
        message.success('添加成功');
      }

      setIsModalVisible(false);
      setEditingCategory(null);
      form.resetFields();
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (category: Category) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除分类"${category.name}"吗？`,
      onOk: async () => {
        try {
          setLoading(true);
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const newCategories = categories.filter(cat => cat.id !== category.id);
          setCategories(newCategories);
          message.success('删除成功');
        } catch (error) {
          message.error('删除失败');
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const handleSort = (id: number, direction: 'up' | 'down') => {
    const currentIndex = categories.findIndex(cat => cat.id === id);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === categories.length - 1)
    ) {
      return;
    }

    const newCategories = [...categories];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    [newCategories[currentIndex], newCategories[targetIndex]] = 
    [newCategories[targetIndex], newCategories[currentIndex]];
    
    setCategories(newCategories);
  };

  const handleStatusChange = async (category: Category) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCategories = categories.map(cat => {
        if (cat.id === category.id) {
          return {
            ...cat,
            status: (cat.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive'
          };
        }
        return cat;
      });
      
      setCategories(newCategories);
      message.success(`分类已${category.status === 'active' ? '禁用' : '启用'}`);
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchOperation = (action: 'enable' | 'disable' | 'delete') => {
    if (!selectedCategories.length) {
      message.warning('请选择分类');
      return;
    }

    const actionMap = {
      enable: '启用',
      disable: '禁用',
      delete: '删除'
    };

    Modal.confirm({
      title: `确认${actionMap[action]}选中的分类？`,
      content: `将${actionMap[action]} ${selectedCategories.length} 个分类`,
      onOk: async () => {
        try {
          setLoading(true);
          await new Promise(resolve => setTimeout(resolve, 500));

          let newCategories = [...categories];
          if (action === 'delete') {
            newCategories = newCategories.filter(cat => 
              !selectedCategories.find(selected => selected.id === cat.id)
            );
          } else {
            newCategories = newCategories.map(cat => {
              if (selectedCategories.find(selected => selected.id === cat.id)) {
                return {
                  ...cat,
                  status: action === 'enable' ? 'active' : 'inactive'
                };
              }
              return cat;
            });
          }

          setCategories(newCategories);
          setSelectedCategories([]);
          message.success(`${actionMap[action]}成功`);
        } catch (error) {
          message.error('操作失败');
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const handleExport = () => {
    const exportData = categories.map(cat => ({
      '分类名称': cat.name,
      '描述': cat.description || '',
      '状态': cat.status === 'active' ? '启用' : '禁用',
      '商品数量': cat.stats?.productCount || 0,
      '销售额': cat.stats?.salesAmount || 0,
      '创建时间': cat.createTime
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '分类列表');
    XLSX.writeFile(wb, `分类列表_${new Date().toLocaleDateString()}.xlsx`);
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(categories);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // 更新排序
    const newCategories = items.map((item, index) => ({
      ...item,
      sort: index + 1
    }));
    
    setCategories(newCategories);
  };

  const downloadTemplate = () => {
    const template = [
      {
        '分类名称': '示例分类',
        '描述': '分类描述示例',
        '父分类': '',  // 留空为一级分类，填写已存在的分类名称作为父分类
        '状态': '启用'  // 启用/禁用
      }
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '分类导入模板');
    XLSX.writeFile(wb, '分类导入模板.xlsx');
  };

  const validateImportData = (data: any[]) => {
    const errors: string[] = [];
    const names = new Set(categories.map(cat => cat.name));

    data.forEach((item, index) => {
      const rowNum = index + 2; // Excel 行号从2开始（1为表头）
      
      // 检查必填字段
      if (!item['分类名称']) {
        errors.push(`第 ${rowNum} 行：分类名称不能为空`);
      }

      // 检查名称重复
      if (names.has(item['分类名称'])) {
        errors.push(`第 ${rowNum} 行：分类名称"${item['分类名称']}"已存在`);
      }

      // 检查父分类是否存在
      if (item['父分类'] && !categories.find(cat => cat.name === item['父分类'])) {
        errors.push(`第 ${rowNum} 行：父分类"${item['父分类']}"不存在`);
      }

      // 检查状态值
      if (item['状态'] && !['启用', '禁用'].includes(item['状态'])) {
        errors.push(`第 ${rowNum} 行：状态值必须为"启用"或"禁用"`);
      }
    });

    return errors;
  };

  const handleImport = async (file: File) => {
    try {
      setIsImporting(true);
      setImportProgress(0);
      
      const reader = new FileReader();
      reader.onload = async (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // 校验数据
        const errors = validateImportData(jsonData);
        if (errors.length > 0) {
          Modal.error({
            title: '导入失败',
            content: (
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            )
          });
          return;
        }

        // 处理导入数据
        const importedCategories = jsonData.map((item: any, index) => {
          const parentName = item['父分类'];
          const parentCategory = parentName 
            ? categories.find(cat => cat.name === parentName)
            : null;

          return {
            id: categories.length + index + 1,
            name: item['分类名称'],
            description: item['描述'],
            status: item['状态'] === '启用' ? 'active' : 'inactive',
            parentId: parentCategory?.id,
            level: parentCategory ? 2 : 1,
            sort: categories.length + index + 1,
            createTime: new Date().toISOString()
          } as Category;
        });

        // 模拟导入进度
        for (let i = 0; i <= 100; i += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setImportProgress(i);
        }
        
        setCategories([...categories, ...importedCategories]);
        message.success(`成功导入 ${importedCategories.length} 个分类`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      message.error('导入失败，请检查文件格式');
    } finally {
      setIsImporting(false);
      setImportProgress(0);
    }
  };

  const getFilteredCategories = () => {
    return categories.filter(cat => {
      // 名称搜索
      const nameMatch = cat.name.toLowerCase().includes(searchText.toLowerCase()) ||
        cat.description?.toLowerCase().includes(searchText.toLowerCase());
      
      // 状态筛选
      const statusMatch = filterStatus === 'all' ? true : cat.status === filterStatus;
      
      // 日期筛选
      const dateMatch = !dateRange[0] || !dateRange[1] ? true :
        dayjs(cat.createTime).isBetween(dateRange[0], dateRange[1], 'day', '[]');
      
      return nameMatch && statusMatch && dateMatch;
    });
  };

  const columns = [
    {
      title: '排序',
      dataIndex: 'sort',
      width: '10%',
      render: (_: any, record: Category) => (
        <Space>
          <Button
            type="link"
            icon={<ArrowUpOutlined />}
            onClick={() => handleSort(record.id, 'up')}
          />
          <Button
            type="link"
            icon={<ArrowDownOutlined />}
            onClick={() => handleSort(record.id, 'down')}
          />
        </Space>
      )
    },
    {
      title: '分类名称',
      dataIndex: 'name',
      width: '20%',
    },
    {
      title: '描述',
      dataIndex: 'description',
      width: '40%',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: '20%',
    },
    {
      title: '商品数量',
      dataIndex: ['stats', 'productCount'],
      width: '10%',
      sorter: (a: Category, b: Category) => 
        (a.stats?.productCount || 0) - (b.stats?.productCount || 0)
    },
    {
      title: '销售额',
      dataIndex: ['stats', 'salesAmount'],
      width: '15%',
      render: (amount?: number) => amount ? `¥${amount.toFixed(2)}` : '-',
      sorter: (a: Category, b: Category) => 
        (a.stats?.salesAmount || 0) - (b.stats?.salesAmount || 0)
    },
    {
      title: '操作',
      key: 'action',
      width: '10%',
      render: (_: any, record: Category) => (
        <Space>
          <Button
            type="link"
            onClick={() => handleStatusChange(record)}
          >
            {record.status === 'active' ? '禁用' : '启用'}
          </Button>
          <Dropdown
            menu={{
              items: [
                {
                  key: 'edit',
                  label: '编辑',
                  onClick: () => {
                    setEditingCategory(record);
                    form.setFieldsValue(record);
                    setIsModalVisible(true);
                  }
                },
                {
                  key: 'delete',
                  label: '删除',
                  danger: true,
                  onClick: () => handleDelete(record)
                },
                {
                  key: 'moveUp',
                  label: '上移',
                  onClick: () => handleSort(record.id, 'up'),
                  disabled: categories.indexOf(record) === 0
                },
                {
                  key: 'moveDown',
                  label: '下移',
                  onClick: () => handleSort(record.id, 'down'),
                  disabled: categories.indexOf(record) === categories.length - 1
                },
                {
                  key: 'history',
                  label: '变更历史',
                  onClick: () => {
                    setSelectedCategoryId(record.id);
                    setIsHistoryModalVisible(true);
                  }
                },
                {
                  key: 'stats',
                  label: '数据统计',
                  onClick: () => {
                    setSelectedCategory(record);
                    setIsStatsModalVisible(true);
                  }
                }
              ]
            }}
          >
            <Button type="link" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      )
    }
  ];

  // 添加统计数据
  const stats = {
    totalCategories: categories.length,
    activeCategories: categories.filter(cat => cat.status === 'active').length,
    totalProducts: categories.reduce((sum, cat) => sum + (cat.stats?.productCount || 0), 0),
    totalSales: categories.reduce((sum, cat) => sum + (cat.stats?.salesAmount || 0), 0)
  };

  // 添加统计图表数据
  const pieData = categories.map(cat => ({
    type: cat.name,
    value: cat.stats?.salesAmount || 0
  }));

  const addLog = (action: OperationLog['action'], category: Category, details: string = '') => {
    const newLog: OperationLog = {
      id: logs.length + 1,
      operatorId: 1, // 应该从用户信息中获取
      operatorName: 'Admin', // 应该从用户信息中获取
      action,
      targetId: category.id,
      targetName: category.name,
      details,
      createTime: new Date().toISOString()
    };
    setLogs([newLog, ...logs]);
  };

  const handleExportWithFormat = (format: string, fields: string[]) => {
    const exportData = categories.map(cat => {
      const data: any = {};
      fields.forEach(field => {
        switch (field) {
          case 'name':
            data['分类名称'] = cat.name;
            break;
          case 'description':
            data['描述'] = cat.description || '';
            break;
          // ... 其他字段
        }
      });
      return data;
    });

    switch (format) {
      case 'xlsx':
        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, '分类列表');
        XLSX.writeFile(wb, `分类列表_${new Date().toLocaleDateString()}.xlsx`);
        break;
      case 'csv':
        // 实现CSV导出
        break;
      case 'json':
        // 实现JSON导出
        break;
    }
  };

  const validateCategory = (values: any) => {
    const errors: string[] = [];
    
    // 名称长度校验
    if (values.name.length < 2 || values.name.length > 20) {
      errors.push('分类名称长度必须在2-20个字符之间');
    }
    
    // 名称唯一性校验
    const existingCategory = categories.find(
      cat => cat.name === values.name && cat.id !== editingCategory?.id
    );
    if (existingCategory) {
      errors.push('分类名称已存在');
    }
    
    // 父子分类关系校验
    if (values.parentId) {
      const parentCategory = categories.find(cat => cat.id === values.parentId);
      if (parentCategory?.level !== 1) {
        errors.push('只能选择一级分类作为父分类');
      }
    }
    
    return errors;
  };

  const handleBatchMove = async (parentId: number) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCategories = categories.map(cat => {
        if (selectedCategories.some(s => s.id === cat.id)) {
          return {
            ...cat,
            parentId,
            level: 2
          };
        }
        return cat;
      });
      
      setCategories(newCategories);
      message.success('批量移动成功');
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchSort = async (startSort: number) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCategories = categories.map(cat => {
        const selectedIndex = selectedCategories.findIndex(s => s.id === cat.id);
        if (selectedIndex > -1) {
          return {
            ...cat,
            sort: startSort + selectedIndex
          };
        }
        return cat;
      });
      
      setCategories(newCategories);
      message.success('批量排序成功');
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.filters}>
          <Space size="middle">
            <Input.Search
              placeholder="搜索分类名称或描述"
              allowClear
              onSearch={value => setSearchText(value)}
              style={{ width: 200 }}
            />
            <Select
              value={filterStatus}
              onChange={value => setFilterStatus(value)}
              style={{ width: 120 }}
            >
              <Select.Option value="all">全部状态</Select.Option>
              <Select.Option value="active">已启用</Select.Option>
              <Select.Option value="inactive">已禁用</Select.Option>
            </Select>
            <RangePicker
              onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs])}
            />
          </Space>
        </div>
        <Space>
          <Upload
            accept=".xlsx,.xls"
            showUploadList={false}
            beforeUpload={(file) => {
              handleImport(file);
              return false;
            }}
          >
            <Button icon={<UploadOutlined />}>批量导入</Button>
          </Upload>
          <Button 
            icon={<DownloadOutlined />}
            onClick={downloadTemplate}
          >
            下载模板
          </Button>
        </Space>
      </div>
      <Row gutter={16} className={styles.stats}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总分类数"
              value={stats.totalCategories}
              suffix="个"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="已启用分类"
              value={stats.activeCategories}
              suffix={`个 (${Math.round(stats.activeCategories / stats.totalCategories * 100)}%)`}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="商品总数"
              value={stats.totalProducts}
              suffix="件"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总销售额"
              value={stats.totalSales}
              precision={2}
              prefix="¥"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} className={styles.charts}>
        <Col span={12}>
          <Card title="分类销售额占比">
            <Pie
              data={pieData}
              angleField="value"
              colorField="type"
              radius={0.8}
              label={{
                type: 'spider',
                content: '{name}\n{percentage}'
              }}
            />
          </Card>
        </Col>
      </Row>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="categories">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              <Table
                components={{
                  body: {
                    row: (props: any) => {
                      const index = categories.findIndex(
                        (item) => item.id === props['data-row-key']
                      );
                      return (
                        <Draggable
                          draggableId={props['data-row-key'].toString()}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <tr
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              {...props}
                              style={{
                                ...props.style,
                                backgroundColor: snapshot.isDragging ? '#fafafa' : ''
                              }}
                            />
                          )}
                        </Draggable>
                      );
                    }
                  }
                }}
                columns={columns}
                dataSource={getFilteredCategories()}
                rowKey="id"
                pagination={{
                  pageSize: 10,
                  total: categories.length,
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: total => `共 ${total} 条`
                }}
                loading={loading}
                rowSelection={{
                  type: 'checkbox',
                  onChange: (selectedRowKeys, selectedRows) => {
                    setSelectedCategories(selectedRows);
                  },
                  getCheckboxProps: (record: Category) => ({
                    disabled: record.id === 1 || record.id === 2,
                    name: record.name
                  })
                }}
              />
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      <Modal
        title="分类信息"
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={editingCategory || {}}
        >
          <Form.Item
            label="分类名称"
            name="name"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="描述"
            name="description"
          >
            <Input.TextArea />
          </Form.Item>
          <Form.Item
            label="父分类"
            name="parentId"
            tooltip="不选择则为一级分类"
          >
            <Select
              allowClear
              placeholder="请选择父分类"
              disabled={editingCategory?.level === 1 && (editingCategory?.children?.length ?? 0) > 0}
            >
              {categories
                .filter(cat => cat.level === 1)
                .map(cat => (
                  <Select.Option 
                    key={cat.id} 
                    value={cat.id}
                    disabled={editingCategory?.id === cat.id}
                  >
                    {cat.name}
                  </Select.Option>
                ))
              }
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              提交
            </Button>
          </Form.Item>
        </Form>
      </Modal>
      <CategoryPermission action="view">
        <Button 
          icon={<ExportOutlined />} 
          onClick={() => setIsExportModalVisible(true)}
        >
          导出数据
        </Button>
      </CategoryPermission>
      <Button 
        icon={<HistoryOutlined />}
        onClick={() => setIsLogModalVisible(true)}
      >
        操作日志
      </Button>
      <Modal
        title="操作日志"
        open={isLogModalVisible}
        onCancel={() => setIsLogModalVisible(false)}
        footer={null}
        width={800}
      >
        <Table
          dataSource={logs}
          columns={[
            {
              title: '操作时间',
              dataIndex: 'createTime',
              width: '20%',
            },
            {
              title: '操作人',
              dataIndex: 'operatorName',
              width: '15%',
            },
            {
              title: '操作类型',
              dataIndex: 'action',
              width: '15%',
            },
            {
              title: '操作对象',
              dataIndex: 'targetName',
              width: '20%',
            },
            {
              title: '详情',
              dataIndex: 'details',
              width: '30%',
            }
          ]}
          pagination={false}
          scroll={{ y: 400 }}
        />
      </Modal>
      <ExportModal
        visible={isExportModalVisible}
        onCancel={() => setIsExportModalVisible(false)}
        onExport={handleExportWithFormat}
        categories={categories}
      />
      <Modal
        title="导入进度"
        open={isImporting}
        footer={null}
        closable={false}
      >
        <Progress percent={importProgress} status="active" />
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          正在导入数据，请稍候...
        </div>
      </Modal>
      <HistoryModal
        visible={isHistoryModalVisible}
        onCancel={() => setIsHistoryModalVisible(false)}
        categoryId={selectedCategoryId}
      />
      <StatsModal
        visible={isStatsModalVisible}
        onCancel={() => setIsStatsModalVisible(false)}
        category={selectedCategory}
      />
      <BatchActionModal
        visible={isBatchActionModalVisible}
        onCancel={() => setIsBatchActionModalVisible(false)}
        categories={categories}
        selectedCategories={selectedCategories}
        onBatchMove={handleBatchMove}
        onBatchSort={handleBatchSort}
      />
    </div>
  );
} 