import {View, Text} from 'react-native';
import React from 'react';
import dayjs from 'dayjs';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import {bucketUrl} from '../utils';
import {receiptHtml} from '../html/receipt';

const {logo} = require('../assets/base64/logo');
const {menIcon} = require('../assets/base64/menIcon');
const {boyIcon} = require('../assets/base64/boyIcon');
const {bagIcon} = require('../assets/base64/bagIcon');
const {smLuggageIcon} = require('../assets/base64/smLuggageIcon');
const {lgLuggageIcon} = require('../assets/base64/lgLuggageIcon');

export const makePdfFromHtml = async (htmlContent, job) => {
  try {
    let options = {
      html: htmlContent,
      fileName: job?.name || `job_${dayjs().format('YYYYMMDD_HHmmss')}`,
      directory: 'Documents',
    };
    let file = await RNHTMLtoPDF.convert(options);
    return file;
  } catch (error) {
    console.log('Error in makePdfFromHtml', error);
    return error;
  }
};

const CreatePdf = async (
  job,
  onlyHtml = false,
  onlyReceiptHtml = false,
  companySettings,
) => {
  try {
    const alphabets = [
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
      'H',
      'I',
      'J',
      'K',
      'L',
      'M',
      'N',
      'O',
      'P',
      'Q',
      'R',
      'S',
      'T',
      'U',
      'V',
      'W',
      'X',
      'Y',
      'Z',
    ];

    const pdfHtml = `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Cabi Manager - Job Receipt</title>
        <style>
          body {
            font-family: 'Roboto', 'Arial', sans-serif;
            background-color: #f8f8f8; /* Softer background */
            margin: 0;
            padding: 0;
            color: #444; /* Dark gray for main text */
          }
          .container {
            width: 95%;
            max-width: 900px;
            margin: 30px auto;
            background: #fff;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); /* Subtle shadow for depth */
          }
          /* --- IMPROVED HEADER STYLES --- */
          .header-content {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 25px; /* More space below header */
            padding-bottom: 15px;
            border-bottom: 1px solid #e0e0e0;
          }
          .header-content img {
            margin-right: 15px;
            width: 32px;
            height: 32px;
            border-radius: 50%; /* Circular logo */
          }
          h1 {
            color: #202F62;
            font-size: 26px; /* Slightly larger for impact */
            font-weight: 700;
            margin: 0;
          }
          .card-heading {
            font-size: 12px; /* Mobile-friendly font size */
            font-weight: 700; /* Extra bold */
            color: #2c3e50;
            margin-bottom: 12px;
            border-bottom: 1px solid #f0f0f0;
            padding-bottom: 6px;
          }
          .details-section {
            display: flex;
            justify-content: space-between;
            gap: 25px; /* More space between columns */
            margin-bottom: 30px;
          }
          .details-card {
            flex: 1;
            padding: 18px;
            border-radius: 10px;
          }
  
          /* --- New Two-Column Grid Styles --- */
          .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px 20px;
            margin-bottom: 10px;
          }
          .info-item h2 {
            font-size: 7px; /* Smaller font size for headings */
            font-weight: 600; /* Less bold font weight */
            margin-bottom: 2px;
            color: #2c3e50;
            border-bottom: none;
            padding-bottom: 0;
          }
          .info-item p {
            margin: 0;
            font-size: 6px; /* Adjusted font size for data to be larger */
  
            color: #444;
          }
  
          p {
            margin: 8px 0;
            font-size: 10px; /* Adjusted paragraph font size */
            line-height: 1.5; /* Improved line spacing */
          }
          .highlight {
            font-size: 11px;
            font-weight: 500;
            color: #000;
          }
          /* --- IMPROVED FOOTER STYLES --- */
          .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 15px;
            border-top: 1px solid #e0e0e0;
            font-size: 9px;
            color: #999;
          }
          .footer-company-name {
            font-weight: 600;
            color: #555;
          }
          /* --- Route Section Styles --- */
          .routes-header {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 15px;
            font-weight: 700;
            color: #2c3e50;
            margin-bottom: 20px;
          }
          .route-item {
            display: flex;
            align-items: stretch;
            position: relative;
          }
          .route-item:not(:last-child)::before {
            content: '';
            position: absolute;
            left: 9px;
            top: 25px;
            height: calc(100% - 25px);
            width: 2px;
            background-color: #ddd;
          }
          .route-timeline {
            position: relative;
            width: 20px;
            margin-right: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .route-icon-circle {
            position: absolute;
            top: 0;
            left: 0;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 10px;
            color: #fff;
            z-index: 2;
          }
          .icon-a {
            background: #4CAF50; /* Green */
          }
          .icon-b {
            background: #F44336; /* Red */
          }
          .route-card {
            flex: 1;
            background: #fff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 25px;
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .route-header-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 5px;
          }
          .route-title {
            font-weight: 600;
            color: #2c3e50;
            font-size: 12px;
          }
          .route-datetime {
            color: #666; /* Subtler color */
            font-size: 11px;
            font-weight: 400;
            white-space: nowrap;
          }
          .route-address {
            font-size: 12px;
            color: #333;
            font-weight: 500;
            margin-top: 7px;
            margin-bottom: 5px;
            display: flex;
            align-items: center;
            gap: 5px;
          }
          .route-contact, .route-note {
            font-size: 11px;
            color: #555;
            margin-top: 5px;
          }
          .icon-group {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-top: 15px;
          }
          .icon-item {
            display: flex;
            align-items: center;
            font-size: 12px;
            color: #555;
          }
          .icon-item img {
            width: 15px;
            height: 15px;
            margin-right: 8px; /* Increased space */
          }
          .icon-item span {
            font-weight: bold; /* Make the numbers bold */
          }
            .header-content-logo{
            border-radius: 100px;
            }
          @media print {
            * {
              -webkit-print-color-adjust: exact !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header-content">
            <img class="header-content-logo" src="${
              !!job?.company_info?.logo
                ? bucketUrl + job?.company_info?.logo
                : logo
            }" />
            <h1>${job?.company_info?.name}</h1>
          </div>
  
          <div class="details-section">
            <div class="details-card">
              <div class="card-heading">Job Details</div>
              <div class="info-grid">
                ${
                  !!job?.name
                    ? `<div class="info-item">
                    <h2>Reference</h2>
                    <p>${job?.name}</p>
                  </div>`
                    : ''
                }
                <div class="info-item">
                  <h2>Job Fare</h2>
                  <p>${companySettings?.currency == '$' ? '$' : '£'}${
      job?.job_fare
    }</p>
                </div>
                <div class="info-item">
                  <h2>Driver's Fare</h2>
                  <p>${companySettings?.currency == '$' ? '$' : '£'}${
      job?.driver_fare
    }</p>
                </div>
                <div class="info-item">
                  <h2>Payment</h2>
                  <p>${
                    job?.payment_method
                      ? job?.payment_method.charAt(0).toUpperCase() +
                        job.payment_method.slice(1)
                      : ''
                  }</p>
                </div>
                <div class="info-item">
                 <h2>Date</h2>
                  <p>${dayjs(job?.createdAt).format('MMM DD, YYYY')}</p>
                </div>
                ${
                  job?.job_status === 'passenger_not_available' &&
                  job?.payment_status === 'paid'
                    ? `
                      <div class="info-item">
                        <h2>Company Released Fare</h2>
                        <p>${companySettings?.currency == '$' ? '$' : '£'}${
                        job?.no_show_job_fare
                      }</p>
                      </div>
                      <div class="info-item">
                        <h2>Driver Released Fare</h2>
                        <p>${companySettings?.currency == '$' ? '$' : '£'}${
                        job?.no_show_driver_fare
                      }</p>
                      </div>
                    `
                    : ''
                }
                
                
              </div>
                 ${
                   !!job?.description
                     ? `<div class="info-item">
                  <h2>Detail</h2>
                  <p>${job?.description}</p>
                </div>`
                     : ''
                 }
            </div>
  
            ${
              job?.is_manual
                ? `
                  <div class="details-card">
                    <div class="card-heading">Driver Details</div>
                    <div class="info-grid">
                      <div class="info-item">
                        <h2>Name</h2>
                        <p>${job?.external_driver_info?.name || ''}</p>
                      </div>
                      <div class="info-item">
                        <h2>Phone</h2>
                        <p>${
                          job?.external_driver_info?.contact_number || ''
                        }</p>
                      </div>
                      <div class="info-item">
                        <h2>Vehicle</h2>
                        <p>${job?.external_driver_info?.vehicle_id || ''}</p>
                      </div>
                      <div class="info-item">
                        <h2></h2>
                        <p></p>
                      </div>
                      <div class="info-item">
                        <h2>Address</h2>
                        <p>${job?.external_driver_info?.address || ''}</p>
                      </div>
                    </div>
                  </div>
                `
                : job?.driver_info && Object.keys(job?.driver_info).length > 0
                ? `
                  <div class="details-card">
                    <div class="card-heading">Driver Details</div>
                    <div class="info-grid">
                      <div class="info-item">
                        <h2>Name</h2>
                        <p>${job?.driver_info?.first_name || ''} ${
                    job?.driver_info?.last_name || ''
                  }</p>
                      </div>
                      ${
                        !!job?.driver_info?.contact_number
                          ? `
                            <div class="info-item">
                              <h2>Phone</h2>
                              <p>${job?.driver_info?.contact_number || ''}</p>
                            </div>
                          `
                          : ''
                      }
                  
                    </div>
                      <div class="info-grid">
     <div class="info-item">
                       <h2>Car Type</h2>
                          <p>${job?.vehicle_category_info?.name || ''}</p>
                      </div>
                   
                       <div class="info-item">
                        <h2>Email</h2>
                        <p>${job?.driver_info?.email || ''}</p>
                      </div>
  
                    
                     
                      </div>
                  </div>
                `
                : ''
            }
          </div>
  
          <div>
            <div class="routes-header">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              Routes
            </div>
            ${job?.job_routes
              ?.map(
                (item, index) => `
              <div class="route-item">
                <div class="route-timeline">
                  <div class="route-icon-circle ${
                    item.purpose === 'pickup' ? 'icon-a' : 'icon-b'
                  }">
                    ${alphabets[index]}
                  </div>
                </div>
                <div class="route-card">
                  <div class="route-content">
                    <div class="route-header-row">
                      <div class="route-title">${
                        item.purpose === 'pickup'
                          ? 'Pickup Location'
                          : 'Drop-off Location'
                      }</div>
                      ${
                        item.purpose === 'pickup'
                          ? `<div class="route-datetime">${dayjs(
                              item.date,
                            ).format('MMM DD, YYYY')}, ${item.time}</div>`
                          : ''
                      }
                    </div>
                    <div class="route-address">
                      <span>📍 ${item.location?.address || 'N/A'}</span>
                    </div>
                    ${
                      item?.contact_number
                        ? `<div class="route-contact">Contact: ${item.contact_number}</div>`
                        : ''
                    }
                 ${
                   item?.passenger_name
                     ? `<div class="route-contact">Passenger Name: ${item?.passenger_name}</div>`
                     : ''
                 }
                    ${
                      item.note
                        ? `<div class="route-note">Note: ${item.note}</div>`
                        : ''
                    }
                    ${
                      item.purpose == 'pickup'
                        ? `<div class="icon-group">
                          <div class="icon-item">
                            <img src="${menIcon}" />
                            <span>${item?.number_of_adults}</span>
                          </div>
                          <div class="icon-item">
                            <img src="${boyIcon}" />
                            <span>${item?.number_of_children}</span>
                          </div>
                          <div class="icon-item">
                            <img src="${bagIcon}" />
                            <span>${item?.number_of_handbags}</span>
                          </div>
                          <div class="icon-item">
                            <img src="${smLuggageIcon}" />
                            <span>${item?.number_of_big_bags}</span>
                          </div>
                          <div class="icon-item">
                            <img src="${lgLuggageIcon}" />
                            <span>${item?.number_of_xl_bags}</span>
                          </div>
                        </div>`
                        : ''
                    }
                  </div>
                </div>
              </div>
            `,
              )
              .join('')}
          </div>
          <div class="footer">
            <p>Generated on ${dayjs().format('MMM DD, YYYY [at] h:mm A')}</p>
            <p>© ${new Date().getFullYear()} <span class="footer-company-name">${
      job?.company_info?.name
    }</span>. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>`;

    if (onlyHtml && onlyReceiptHtml) {
      return {html: receiptHtml(job, companySettings)};
    }
    if (onlyHtml) {
      return {html: pdfHtml};
    } else {
      let options = {
        html: onlyReceiptHtml ? receiptHtml(job, companySettings) : pdfHtml,
        fileName: job?.name || `job_${dayjs().format('YYYYMMDD_HHmmss')}`,
        directory: 'Documents',
      };
      let file = await RNHTMLtoPDF.convert(options);
      return file;
    }
  } catch (error) {
    console.log('Error in CreatePdf', error);
    return error;
  }
};

export default CreatePdf;
