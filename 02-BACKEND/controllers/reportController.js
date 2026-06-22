const Order = require('../models/Order');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const formatCurrency = require('../utils/formatCurrency');

// @desc    Generate Revenue PDF
// @route   GET /api/reports/revenue/pdf
// @access  Private/Admin
exports.generateRevenuePDF = async (req, res, next) => {
    try {
        const orders = await Order.find({ status: { $ne: 'Cancelled' } }).populate('user', 'name');
        
        const doc = new PDFDocument();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=revenue-report.pdf');
        
        doc.pipe(res);

        doc.fontSize(20).text('SFC Family Restaurant - Revenue Report', { align: 'center' });
        doc.moveDown();
        
        let totalRevenue = 0;

        orders.forEach(order => {
            doc.fontSize(12).text(`Order ID: ${order._id}`);
            doc.text(`Customer: ${order.user?.name}`);
            doc.text(`Amount: ${formatCurrency(order.totalAmount)}`);
            doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`);
            doc.moveDown();
            totalRevenue += order.totalAmount;
        });

        doc.moveDown();
        doc.fontSize(16).text(`Total Revenue: ${formatCurrency(totalRevenue)}`, { align: 'right' });

        doc.end();
    } catch (error) {
        next(error);
    }
};

// @desc    Generate Orders Excel
// @route   GET /api/reports/orders/excel
// @access  Private/Admin
exports.generateOrdersExcel = async (req, res, next) => {
    try {
        const orders = await Order.find().populate('user', 'name email');
        
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Orders');

        sheet.columns = [
            { header: 'Order ID', key: 'id', width: 30 },
            { header: 'Customer', key: 'customer', width: 20 },
            { header: 'Email', key: 'email', width: 25 },
            { header: 'Amount', key: 'amount', width: 15 },
            { header: 'Status', key: 'status', width: 15 },
            { header: 'Date', key: 'date', width: 20 }
        ];

        orders.forEach(order => {
            sheet.addRow({
                id: order._id.toString(),
                customer: order.user?.name,
                email: order.user?.email,
                amount: order.totalAmount,
                status: order.status,
                date: new Date(order.createdAt).toLocaleDateString()
            });
        });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=orders-report.xlsx');

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        next(error);
    }
};
