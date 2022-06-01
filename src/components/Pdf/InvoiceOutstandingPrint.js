import React from 'react';
import moment from 'moment';
import numeral from 'numeral';
import jsPDF from 'jspdf';
import angkaTerbilangJs from '@develoka/angka-terbilang-js';
import 'jspdf-autotable';
import { companyAbbr, prependNumbers } from '../../config';

const invoiceOutstandingPrint = props => {
  const {
    outstandingId,
    outstandingCustomer,
    outstandingDuration,
    outstandingAngsuran,
    outstandingDueDate,
    outstandingInitialPayment,
    outstandingDetail,
    outstandingCreatedDate
  } = props;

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

  const invoiceCreatedDate = moment(parseInt(outstandingCreatedDate, 10));

  doc.text(
    `${prependNumbers(
      outstandingId
    )}/${companyAbbr}/${invoiceCreatedDate.format('MMM/YYYY')}`,
    160,
    10
  );
  doc.text(`Sudah diterima dari: ${outstandingCustomer.customerName}`, 12, 30);
  outstandingCustomer.customerPhone &&
    doc.text(`${outstandingCustomer.customerPhone}`, 65, 36);
  outstandingCustomer.address &&
    doc.text(`${outstandingCustomer.address}`, 65, 42);

  doc.text(
    `Uang sebanyak: Rp${numeral(outstandingInitialPayment).format('0,0')}`,
    12,
    48
  );

  doc.text(`# ${angkaTerbilangJs(outstandingInitialPayment)} rupiah #`, 50, 54);
  outstandingDetail.forEach((item, index) => {
    let baseString = `Untuk pembayaran: Uang muka 1 unit motor ${
      item.bikeStockBrand
    }`;

    if (item.bikeStockManufDate) {
      baseString += ` Tahun ${item.bikeStockManufDate}`;
    }

    if (item.bikeStockWarna) {
      baseString += ` Warna: ${item.bikeStockWarna}`;
    }
    doc.text(baseString, 12, 70 + index * 18);
    item.bikeStockPlateNumber &&
      doc.text(`No Polisi: ${item.bikeStockPlateNumber}`, 58, 76 + index * 18);
    doc.text(
      `Angsuran: Rp${numeral(outstandingAngsuran).format(
        '0,0'
      )},-/${outstandingDuration} Bulan per tanggal ${outstandingDueDate}`,
      12,
      82 + index * 18
    );
  });

  doc.text(
    `Tanjungpinang, ${invoiceCreatedDate.format('D MMM YYYY')}`,
    135,
    115
  );

  // window.open(doc.output('bloburl'));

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
