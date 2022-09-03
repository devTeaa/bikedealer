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

  for (let i = 0; i < 2; i++) {
    if (i === 1) {
      doc.addPage();
    }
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

    doc.setFontSize(18);
    doc.setTextColor('#000');
    doc.setFontStyle('normal');
    doc.setFont('courier');
    doc.text('Bukti Pengeluaran Kas', 35, 15);

    doc.setFontSize(12);

    const invoiceCreatedDate = moment(parseInt(outstandingCreatedDate, 10));

    // doc.text(
    //   `${prependNumbers(
    //     outstandingId
    //   )}/${companyAbbr}/${invoiceCreatedDate.format('MMM/YYYY')}`,
    //   160,
    //   10
    // );

    const totalOTR = outstandingDetail
      .map(item => item.bikeStockOTR)
      .reduce((a, b) => a + b, 0);
    const totalBike = outstandingDetail.map(
      item =>
        `${item.bikeStockVendor} ${item.bikeStockBrand} ${item.bikeStockManufDate} ${item.bikeStockWarna}`
    );
    const totalNoRangka = outstandingDetail
      .map(item => item.bikeStockNoRangka)
      .join(', ');
    const totalNoMesin = outstandingDetail
      .map(item => item.bikeStockNoMesin)
      .join(', ');
    const JTO = (outstandingDueDate + 5) % 30;

    doc.text(
      `Tanjungpinang, ${invoiceCreatedDate.format('D MMM YYYY')}`,
      135,
      15
    );

    doc.text(`Dibayar kepada: ${outstandingCustomer.customerName}`, 12, 30);
    doc.text(`Sejumlah:`, 12, 36);
    doc.text(`Rp${numeral(totalOTR).format('0,0')}`, 53, 36);
    doc.text(`# ${angkaTerbilangJs(totalOTR)} rupiah #`, 53, 42);
    // doc.text(`Phone: ${outstandingCustomer.customerPhone}`, 12, 42);

    doc.text(`Keterangan:`, 12, 48);
    doc.text(`Gadai BPKP a/n ${outstandingCustomer.customerName} ${outstandingDetail[0].bikeStockPlateNumber}`, 53, 48);
    doc.text(`${totalBike}`, 53, 54);
    doc.text(`No Rangka: ${totalNoRangka}`, 53, 60);
    doc.text(`No Mesin: ${totalNoMesin}`, 53, 66);
    doc.text(
      `Angsuran: Rp${numeral(outstandingAngsuran).format(
        '0,0'
      )}/${outstandingDuration} bulan per tanggal ${JTO}`,
      53,
      72
    );

    doc.text('Disetujui', 15, 115);

    doc.text('Penerima', 150, 115);
    doc.text(`${outstandingCustomer.customerName}`, 150, 140);

    // outstandingCustomer.customerPhone &&
    //   doc.text(`${outstandingCustomer.customerPhone}`, 65, 36);
    // outstandingCustomer.address &&
    //   doc.text(`${outstandingCustomer.address}`, 65, 42);

    // doc.text(
    //   `Uang sebanyak: Rp${numeral(outstandingInitialPayment).format('0,0')}`,
    //   12,
    //   48
    // );

    // doc.text(`# ${angkaTerbilangJs(outstandingInitialPayment)} rupiah #`, 50, 54);
    // outstandingDetail.forEach((item, index) => {
    //   let baseString = `Untuk pembayaran: Uang muka 1 unit motor ${
    //     item.bikeStockBrand
    //   }`;

    //   if (item.bikeStockManufDate) {
    //     baseString += ` Tahun ${item.bikeStockManufDate}`;
    //   }

    //   if (item.bikeStockWarna) {
    //     baseString += ` Warna: ${item.bikeStockWarna}`;
    //   }
    //   doc.text(baseString, 12, 70 + index * 18);
    //   item.bikeStockPlateNumber &&
    //     doc.text(`No Polisi: ${item.bikeStockPlateNumber}`, 58, 76 + index * 18);
    //   doc.text(
    //     `Angsuran: Rp${numeral(outstandingAngsuran).format(
    //       '0,0'
    //     )},-/${outstandingDuration} Bulan per tanggal ${outstandingDueDate}`,
    //     12,
    //     82 + index * 18
    //   );
    // });

    // window.open(doc.output('bloburl'));

    // doc.autoTable(jspdfStyle(pageContent));
  }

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
