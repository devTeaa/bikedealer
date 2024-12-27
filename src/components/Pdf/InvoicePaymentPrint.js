import React from 'react';
import moment from 'moment';
import numeral from 'numeral';
import jsPDF from 'jspdf';
import angkaTerbilangJs from '@develoka/angka-terbilang-js';
import 'jspdf-autotable';
import {
  companyAbbr,
  formulaTransactionPaidValue,
  prependNumbers
} from '../../config';

const invoiceOutstandingPrint = props => {
  const {
    paymentId,
    transactionCustomer: { customerName, customerIdentityNumber },
    transactionHeader: {
      transactionId,
      transactionInvoiceId,
      transactionDuration,
      transactionAngsuran,
      transactionDueDayDate
    },
    outstandingDetail,
    transactionPaymentInvoiceId,
    transactionDiscount,
    transactionDurationPaid,
    transactionTambahHutang,
    completePaymentList,
    transactionCreatedDate,
    transactionPaymentDate
  } = props;

  const {
    transactionPaidValue,
    transactionPaidAngsuran,
    interestValue
  } = formulaTransactionPaidValue({
    paymentId,
    transactionAngsuran,
    transactionDiscount,
    transactionDueDayDate,
    transactionDurationPaid: numeral(transactionDurationPaid).value(),
    transactionTambahHutang,
    completePaymentList: completePaymentList.filter(
      item => item.listId !== paymentId
    ).filter(item => Number(paymentId) > Number(item.listId)),
    transactionCreatedDate,
    transactionDetail: outstandingDetail,
    transactionPaymentDate
  });

  const angsuranKe = completePaymentList
    .filter(item => item.listId !== paymentId)
    .filter(item => Number(paymentId) > Number(item.listId))
    .map(item => item.listDurationPaid)
    .reduce((a, b) => a + b, 0);

  // eslint-disable-next-line new-cap
  const doc = new jsPDF('l', 'mm', 'a5');

  for (let i = 0; i < 2; i++) {
    if (i === 1) {
      doc.addPage();
    }

    doc.setFontSize(24);
    doc.setTextColor('#000');
    doc.setFontStyle('normal');
    doc.setFont('courier');
    doc.text('Kwitansi', 75, 15);

    doc.setFontSize(12);

    const invoiceCreatedDate = moment(
      parseInt(
        completePaymentList.find(item => item.listId === paymentId)
          .listInputDate,
        10
      )
    );

    doc.text(
      `${prependNumbers(
        transactionPaymentInvoiceId
      )}/${companyAbbr}/${invoiceCreatedDate.format('MMM/YYYY')}`,
      155,
      10
    );

    doc.text(`Sudah diterima dari: sdr. ${customerName}`, 12, 30);
    // doc.text(`${customerIdentityNumber}`, 65, 36);

    doc.text(`Uang sebanyak:`, 12, 45);

    doc.text(`# ${angkaTerbilangJs(transactionPaidValue)} rupiah #`, 66, 45);

    doc.text(`Untuk pembayaran:`, 12, 70);

    const currentAngsuranKe = completePaymentList.find(
      item => item.listId === paymentId
    ).listDurationPaid;

    const angsuranText = Array.from(Array(currentAngsuranKe).keys())
      .map(value => prependNumbers(angsuranKe + value + 1, 2))
      .join(', ')
      .replace(/, ([^,]*)$/, ', dan $1');

    const JTO = (transactionDueDayDate + 5) % 30;

    if (transactionDuration === 1) {
      doc.text(
        `Penjualan cash ${angsuranText}`,
        66,
        70
      );
    } else if (angsuranText !== '') {
      doc.text(
        `Angsuran ke ${angsuranText} dari ${prependNumbers(
          transactionDuration,
          2
        )} bulan dengan JTO. ${JTO}`,
        66,
        70
      );
    } else {
      doc.text(
        `Denda angsuran`,
        66,
        70
      );
    }
    
    const totalNoRangka = outstandingDetail
      .map(item => item.bikeStockNoRangka)
      .join(', ');
    const totalNoMesin = outstandingDetail
      .map(item => item.bikeStockNoMesin)
      .join(', ');

    outstandingDetail.forEach((item, index) => {
      doc.text(`atas 1 unit ${item.bikeStockBrand} ${item.bikeStockPlateNumber}`, 66, 76 + index * 18);
      doc.text(`${item.bikeStockPlateNumber}`, 66, 82 + index * 18);
    });

    doc.text(`No Rangka ${totalNoRangka}`, 66, 88);
    doc.text(`No Mesin ${totalNoMesin}`, 66, 94);

    if (transactionDurationPaid > 0) {
      doc.text(`Angsuran:`, 12, 105);
      doc.text(`Rp${numeral(transactionPaidAngsuran).format('0,0')}`, 66, 105);

      doc.text(`Denda:`, 12, 111);
      doc.text(`Rp${numeral(interestValue).format('0,0')}`, 66, 111);
    } else if (transactionDiscount) {
      doc.text(`Discount:`, 12, 111);
      doc.text(`Rp${numeral(transactionDiscount).format('0,0')}`, 66, 111);
    }

    if (transactionDurationPaid !== 0 && interestValue && false) {
      doc.text(`Denda:`, 12, 111);
      doc.text(`Rp${numeral(interestValue).format('0,0')}`, 66, 111);
    }

    // doc.text(`Total:`, 12, 123);
    // doc.text(`Rp${numeral(transactionPaidValue + interestValue).format('0,0')}`, 66, 123);
    // doc.text(`Rp${numeral(transactionPaidValue - interestValue).format('0,0')} (Denda: ${numeral(interestValue).format('0,0')})`, 66, 117);

    console.log(completePaymentList)

    let totalHutangBerjalan = completePaymentList.map(item => item.listTambahHutang).reduce((a, b) => a + b)

    if (transactionDurationPaid === 0 && transactionDiscount) {
      totalHutangBerjalan = totalHutangBerjalan - transactionDiscount

      doc.text(`Total Hutang:`, 12, 117);
      doc.text(`Rp${numeral(transactionPaidValue).format('0,0')}`, 66, 117);
    }

    doc.text(`Total:`, 12, 129);
    doc.text(`Rp${numeral(transactionPaidValue - transactionDiscount).format('0,0')}`, 66, 129);

    // if (transactionTambahHutang) {
    //   doc.text(`Denda:`, 12, 123);
    //   doc.text(`Rp${numeral(transactionTambahHutang).format('0,0')}`, 66, 123);
    // }

    doc.text(
      `Tanjungpinang, ${invoiceCreatedDate.format('D MMM YYYY')}`,
      135,
      115
    );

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
