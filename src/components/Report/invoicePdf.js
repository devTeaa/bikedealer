// import React from 'react';
// import moment from 'moment';
// import numeral from 'numeral';
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';

// const invoicePdf = props => {
//   const { transactionId } = props;

//   const columnTransactions = [
//     { title: 'Merek Motor', dataKey: 'bikeBrand' },
//     { title: 'Plat Motor', dataKey: 'bikePlateNumber' },
//     { title: 'Harga Motor', dataKey: 'bikeSell' },
//     { title: 'Anguran ke', dataKey: 'paymentNumber' }
//   ];

//   const dataTransactions = [];

//   const customerName = 'Test';
//   const customerAddress = '08123123';
//   const customerPhoneNumber = '08123123';
//   const customerIdentityNumber = '08123123';

//   const jspdfStyle = (
//     pageContent = null,
//     lastY = null,
//     marginRight = null,
//     marginLeft = null,
//     useHeader = null
//   ) => ({
//     addPageContent: pageContent || '',
//     showHeader: useHeader === null,
//     margin: {
//       top: 30,
//       right: marginRight || 15,
//       bottom: 44,
//       left: marginLeft || 15
//     },
//     startY: lastY === null ? 65 : lastY + 5,
//     tableLineColor: [0, 0, 0],
//     tableLineWidth: 0.1,
//     styles: {
//       font: 'courier',
//       fontSize: 8,
//       textColor: [0, 0, 0],
//       lineColor: [44, 62, 80],
//       lineWidth: 0.25
//     },
//     headerStyles: {
//       fillColor: [255, 255, 255],
//       lineWidth: 0
//     },
//     bodyStyles: {
//       fillColor: [255, 255, 255],
//       lineWidth: 0
//     },
//     alternateRowStyles: {
//       fillColor: [240, 240, 240]
//     },
//     columnStyles: {
//       invoiceId: {
//         columnWidth: 'wrap'
//       },
//       invoiceDate: {
//         columnWidth: 30
//       }
//     }
//   });

//   // eslint-disable-next-line new-cap
//   const doc = new jsPDF('potrait', 'mm', 'letter');

//   const pageContent = data => {
//     // HEADER

//     // HEADER LOGO
//     // doc.setFontSize(10);
//     // doc.setTextColor('#000');
//     // doc.setFontStyle('bold');
//     // doc.addImage(TransactionLogo, 'png', data.settings.margin.left, 10, 10, 10);
//     // doc.text('Wishy Washy Laundry', data.settings.margin.left + 15, 15);

//     doc.setFontSize(8);
//     doc.setTextColor('#808080');
//     doc.setFontStyle('normal');
//     doc.text('We clean, you relax', data.settings.margin.left + 15, 19);
//     // ================================================
//   };

//   doc.setFontSize(10);
//   doc.setTextColor('#000');
//   doc.setFont('courier');

//   doc.text(`Nama Pelanggan: ${customerName}`, 15, 28);
//   doc.text(`No Telepeon: ${customerPhoneNumber}`, 15, 33);

//   doc.autoTable(
//     columnTransactions,
//     [...dataTransactions],
//     jspdfStyle(pageContent)
//   );

//   return <h1>Test</h1>;

//   // if (
//   //   RegExp(
//   //     'Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini'
//   //   ).test(navigator.userAgent)
//   // ) {
//   //   window.open(doc.output('bloburl'), '_blank');
//   //   return <React.Fragment />;
//   // }

//   // return (
//   //   <embed
//   //     id="output"
//   //     type="application/pdf"
//   //     src={doc.output('datauristring')}
//   //   />
//   // );
// };

// export default invoicePdf;
