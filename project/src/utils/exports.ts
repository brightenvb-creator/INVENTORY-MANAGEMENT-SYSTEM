import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Product, Supplier, InventoryReport } from '../types';

export const exportToCSV = (data: any[], filename: string, headers: string[]) => {
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => 
      JSON.stringify(row[header.toLowerCase().replace(' ', '')] || '')
    ).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportProductsToCSV = (products: Product[], suppliers: Supplier[]) => {
  const headers = ['Name', 'SKU', 'Category', 'Quantity', 'Min Stock', 'Unit Price', 'Supplier', 'Status'];
  const data = products.map(product => {
    const supplier = suppliers.find(s => s.id === product.supplierId);
    return {
      name: product.name,
      sku: product.sku,
      category: product.category,
      quantity: product.quantity,
      minstock: product.minStock,
      unitprice: `$${product.unitPrice.toFixed(2)}`,
      supplier: supplier?.name || 'Unknown',
      status: product.status
    };
  });
  
  exportToCSV(data, 'products-inventory', headers);
};

export const exportSuppliersToCSV = (suppliers: Supplier[]) => {
  const headers = ['Name', 'Contact Person', 'Email', 'Phone', 'City', 'Country', 'Status'];
  const data = suppliers.map(supplier => ({
    name: supplier.name,
    contactperson: supplier.contactPerson,
    email: supplier.email,
    phone: supplier.phone,
    city: supplier.city,
    country: supplier.country,
    status: supplier.status
  }));
  
  exportToCSV(data, 'suppliers', headers);
};

export const exportToPDF = async (elementId: string, filename: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};