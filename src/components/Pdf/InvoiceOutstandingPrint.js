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
    outstandingInvoiceId,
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
    if (i === 1) {
      doc.addPage();
    }

    doc.setFontSize(24);
    doc.setTextColor('#000');
    doc.setFontStyle('normal');
    doc.setFont('courier');
    doc.text('Kwitansi', 75, 15);

    doc.setFontSize(12);

    const invoiceCreatedDate = moment(parseInt(outstandingCreatedDate, 10));

    doc.text(
      `${prependNumbers(
        outstandingInvoiceId
      )}/${companyAbbr}/${invoiceCreatedDate.format('MMM/YYYY')}`,
      160,
      10
    );
    doc.text(
      `Sudah diterima dari: sdr. ${outstandingCustomer.customerName}`,
      12,
      30
    );
    // outstandingCustomer.customerPhone &&
    //   doc.text(`${outstandingCustomer.customerPhone}`, 65, 36);
    // outstandingCustomer.address &&
    //   doc.text(`${outstandingCustomer.address}`, 65, 42);

    doc.text(`Uang sebanyak:`, 12, 48);

    doc.text(`# ${angkaTerbilangJs(outstandingInitialPayment)} rupiah #`, 66, 48);

    outstandingDetail.forEach((item, index) => {
      // let baseString = `Untuk pembayaran: Uang muka 1 unit motor ${
      //   item.bikeStockBrand
      // }`;

      // if (item.bikeStockManufDate) {
      //   baseString += ` Tahun ${item.bikeStockManufDate}`;
      // }

      // if (item.bikeStockWarna) {
      //   baseString += ` Warna: ${item.bikeStockWarna}`;
      // }
      // item.bikeStockPlateNumber &&
      //   doc.text(`No Polisi: ${item.bikeStockPlateNumber}`, 58, 76 + index * 18);

      doc.text(`Untuk pembayaran:`, 12, 70 + index * 18);
      doc.text(
        `Uang muka 1 unit motor ${item.bikeStockVendor} ${item.bikeStockBrand}`,
        66,
        70 + index * 18
      );

      let detailBike = '';
      if (item.bikeStockManufDate) {
        detailBike += `Tahun: ${item.bikeStockManufDate}  `;
      }
      if (item.bikeStockWarna) {
        detailBike += `Warna: ${item.bikeStockWarna}  `;
      }
      if (item.bikeStockPlateNumber) {
        detailBike += `No Polisi: ${item.bikeStockPlateNumber} `;
      }
      doc.text(detailBike, 66, 76 + index * 18);

      let bikeMesinRangka = '';
      if (item.bikeStockNoRangka) {
        bikeMesinRangka += `No Rangka: ${item.bikeStockNoRangka}  `;
      }
      if (item.bikeStockNoMesin) {
        bikeMesinRangka += `No Mesin: ${item.bikeStockNoMesin}  `;
      }
      doc.text(bikeMesinRangka, 66, 82 + index * 18);

      const JTO = (outstandingDueDate + 5) % 30;
      doc.text(
        `angsuran Rp${numeral(outstandingAngsuran).format(
          '0,0'
        )},-/${outstandingDuration} Bulan per tanggal ${JTO}`,
        66,
        88 + index * 18
      );
    });

    doc.text(`Jumlah:`, 12, 105);
    doc.text(`Rp${numeral(outstandingInitialPayment).format('0,0')}`, 66, 105);

    doc.text(
      `Tanjungpinang, ${invoiceCreatedDate.format('D MMM YYYY')}`,
      135,
      115
    );
  }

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
