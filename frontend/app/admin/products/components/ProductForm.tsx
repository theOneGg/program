'use client';

import { Form, Input, InputNumber, Select, Upload, Space, Button, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import type { Product } from '../types';

interface ProductFormProps {
  initialValues?: Product | null;
  onSubmit: (values: any) => Promise<void>;
  onCancel: () => void;
  categories: { id: number; name: string }[];
}

export function ProductForm({ initialValues, onSubmit, onCancel, categories }: ProductFormProps) {
  const [form] = Form.useForm();
  
  // 处理图片上传
  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  // 处理表单提交
  const handleSubmit = async (values: any) => {
    try {
      // 处理图片数据
      const images = values.images.map((file: UploadFile) => file.url || file.response?.url);
      const mainImage = images[0] || '';

      // 处理规格数据
      const specs = {
        color: values.color,
        size: values.size
      };

      await onSubmit({
        ...values,
        images,
        mainImage,
        specs
      });
    } catch (error) {
      message.error('提交失败');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={{
        ...initialValues,
        images: initialValues?.images.map(url => ({
          uid: url,
          name: url.split('/').pop(),
          status: 'done',
          url
        }))
      }}
      onFinish={handleSubmit}
    >
      <Form.Item
        label="商品名称"
        name="name"
        rules={[{ required: true, message: '请输入商品名称' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="商品分类"
        name="categoryId"
        rules={[{ required: true, message: '请选择商品分类' }]}
      >
        <Select>
          {categories.map(category => (
            <Select.Option key={category.id} value={category.id}>
              {category.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="商品图片"
        name="images"
        valuePropName="fileList"
        getValueFromEvent={normFile}
        rules={[{ required: true, message: '请上传商品图片' }]}
      >
        <Upload
          listType="picture-card"
          maxCount={5}
          action={`${process.env.NEXT_PUBLIC_API_URL || ''}/api/upload`} // 需要实现上传接口
          accept="image/*"
        >
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>上传</div>
          </div>
        </Upload>
      </Form.Item>

      <Form.Item
        label="商品价格"
        name="price"
        rules={[{ required: true, message: '请输入商品价格' }]}
      >
        <InputNumber
          min={0}
          precision={2}
          addonBefore="¥"
          style={{ width: 200 }}
        />
      </Form.Item>

      <Form.Item
        label="原价"
        name="originalPrice"
      >
        <InputNumber
          min={0}
          precision={2}
          addonBefore="¥"
          style={{ width: 200 }}
        />
      </Form.Item>

      <Form.Item
        label="库存"
        name="stock"
        rules={[{ required: true, message: '请输入库存数量' }]}
      >
        <InputNumber min={0} style={{ width: 200 }} />
      </Form.Item>

      {/* 简单规格 */}
      <Form.Item label="颜色" name="color">
        <Select mode="tags" style={{ width: '100%' }} placeholder="输入颜色后回车">
          <Select.Option value="红色">红色</Select.Option>
          <Select.Option value="蓝色">蓝色</Select.Option>
          <Select.Option value="黑色">黑色</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item label="尺码" name="size">
        <Select mode="tags" style={{ width: '100%' }} placeholder="输入尺码后回车">
          <Select.Option value="S">S</Select.Option>
          <Select.Option value="M">M</Select.Option>
          <Select.Option value="L">L</Select.Option>
          <Select.Option value="XL">XL</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        label="商品描述"
        name="description"
      >
        <Input.TextArea rows={4} />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            提交
          </Button>
          <Button onClick={onCancel}>取消</Button>
        </Space>
      </Form.Item>
    </Form>
  );
} 