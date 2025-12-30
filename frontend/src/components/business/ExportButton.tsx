import React, { useState } from 'react';
import { Button, Dropdown, message } from 'antd';
import type { MenuProps } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import { exportService, ExportParams } from '@/services/export';
import * as XLSX from 'xlsx';

interface ExportButtonProps {
  data: any[];
  filename: string;
  columns: {
    title: string;
    dataIndex: string;
  }[];
}

const ExportButton: React.FC<ExportButtonProps> = ({ data, filename, columns }) => {
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  const exportToCSV = () => {
    const headers = columns.map(col => col.title).join(',');
    const rows = data.map(item => 
      columns.map(col => item[col.dataIndex]).join(',')
    ).join('\n');
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}.csv`;
    link.click();
  };

  const items = [
    { key: 'excel', label: '导出 Excel', onClick: exportToExcel },
    { key: 'csv', label: '导出 CSV', onClick: exportToCSV }
  ];

  return (
    <Dropdown menu={{ items }}>
      <Button icon={<DownloadOutlined />}>导出</Button>
    </Dropdown>
  );
};

export default ExportButton; 