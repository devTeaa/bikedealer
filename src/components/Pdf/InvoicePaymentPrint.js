import React from 'react';
import moment from 'moment';
import numeral from 'numeral';
import jsPDF from 'jspdf';
import angkaTerbilangJs from '@develoka/angka-terbilang-js';
import 'jspdf-autotable';
import { companyAbbr, formulaTransactionPaidValue } from '../../config';

const invoiceOutstandingPrint = props => {
  const {
    paymentId,
    transactionCustomer: { customerName, customerIdentityNumber },
    transactionHeader: {
      transactionId,
      transactionAngsuran,
      transactionDueDayDate
    },
    outstandingDetail,
    transactionDiscount,
    transactionDurationPaid,
    transactionTambahHutang,
    completePaymentList,
    transactionCreatedDate
  } = props;

  const { transactionPaidValue, angsuranKe } = formulaTransactionPaidValue({
    paymentId,
    transactionAngsuran,
    transactionDiscount,
    transactionDueDayDate,
    transactionDurationPaid,
    transactionTambahHutang,
    completePaymentList
  });

  const jspdfStyle = (
    pageContent = null,
    marginRight = null,
    marginLeft = null,
    useHeader = null
  ) => ({
    addPageContent: pageContent || '',
    showHeader: useHeader === null,
    margin: {
      top: 0,
      right: marginRight || 15,
      bottom: 0,
      left: marginLeft || 20
    },
    startY: 0,
    tableLineColor: [0, 0, 0],
    tableLineWidth: 0.1,
    styles: {
      font: 'courier',
      fontSize: 8,
      textColor: [0, 0, 0],
      lineColor: [44, 62, 80],
      lineWidth: 0.25
    },
    headerStyles: {
      fillColor: [255, 255, 255],
      lineWidth: 0
    },
    bodyStyles: {
      fillColor: [255, 255, 255],
      lineWidth: 0
    },
    alternateRowStyles: {
      fillColor: [240, 240, 240]
    },
    columnStyles: {
      invoiceId: {
        columnWidth: 'wrap'
      },
      invoiceDate: {
        columnWidth: 30
      }
    }
  });

  // eslint-disable-next-line new-cap
  const doc = new jsPDF('l', 'mm', 'a5');

  // const pageContent = data => {
  //   // HEADER

  //   // HEADER LOGO
  //   // doc.addImage(TransactionLogo, 'png', data.settings.margin.left, 10, 10, 10);
  //   // doc.text('Wishy Washy Laundry', data.settings.margin.left + 15, 15);

  //   doc.setFontSize(24);
  //   doc.setTextColor('#000');
  //   doc.setFontStyle('normal');
  //   doc.text('Kwitansi', data.settings.margin.left + 60, 15);
  //   // ================================================
  // };

  doc.setFontSize(24);
  doc.setTextColor('#000');
  doc.setFontStyle('normal');
  doc.setFont('courier');
  doc.text('Kwitansi', 75, 15);

  doc.setFontSize(12);

  const invoiceCreatedDate = moment(parseInt(transactionCreatedDate, 10));

  doc.text(
    `${transactionId}/${paymentId}/${companyAbbr}/${invoiceCreatedDate.format(
      'MMM/YYYY'
    )}`,
    160,
    10
  );

  doc.text(`Sudah diterima dari: ${customerName}`, 12, 30);
  doc.text(`${customerIdentityNumber}`, 65, 36);

  doc.text(
    `Uang sebanyak: Rp${numeral(transactionPaidValue).format('0,0')}`,
    12,
    45
  );

  doc.text(`# ${angkaTerbilangJs(transactionPaidValue)} rupiah #`, 50, 51);

  doc.text(`Angsuran ke ${angsuranKe}`, 50, 57);

  doc.text(`Untuk pembayaran:`, 12, 70);

  outstandingDetail.forEach((item, index) => {
    doc.text(
      `- ${item.bikeStockBrand} (${item.bikeStockManufDate})`,
      12,
      77 + index * 18
    );
    doc.text(`No rangka: ${item.bikeStockNoRangka}`, 17, 83 + index * 18);
    doc.text(`No mesin: ${item.bikeStockNoMesin}`, 17, 89 + index * 18);
  });

  doc.text(
    `Tanjungpinang, ${invoiceCreatedDate.format('D MMM YYYY')}`,
    135,
    115
  );

  window.open(doc.output('bloburl'));

  // doc.autoTable(jspdfStyle(pageContent));

  return (
    <embed
      id="output"
      type="application/pdf"
      style={{
        width: '100%',
        height: '800px'
      }}
      src={doc.output('datauristring')}
    />
  );
};

export default invoiceOutstandingPrint;
