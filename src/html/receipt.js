import dayjs from 'dayjs';
import {bucketUrl} from '../utils';
import {selectCompanySettings} from '../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';
import strings from '../utils/strings';

const {profileImg} = require('../assets/base64/profileImg');

export const receiptHtml = (payout, companySettings) => {
  return `<!DOCTYPE html>
<html>
<head>
    <title>Payout Receipt</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: #ffffff;
        }
    </style>
</head>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #ffffff; color: #333;">

    <div style="max-width: 450px; margin: auto; border: 1px solid #eee; border-radius: 15px; padding: 25px;">

        <div style="text-align: center; padding: 20px; background-color: #f8f9fa; border-radius: 10px; margin-bottom: 30px;">
                <h2 style="font-size: 16px; color: #333; margin-top: 0px; margin-bottom: 15px; font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 10px;">${
                  payout?.company_info?.name
                }</h2>
            <p style="color: #6c757d; font-size: 14px; margin: 0;">${
              payout?.payout_id
            }</p>
            <h1 style="color: #0d6efd; font-size: 48px; margin: 10px 0; font-weight: 700;">
            ${
              companySettings.currency == strings.USD
                ? strings.USD
                : strings.GBP
            }${payout?.amount}.00
             </h1>
            <p style="color: #6c757d; font-size: 14px; margin: 0;">${dayjs(
              payout?.date,
            ).format('DD-MM-YYYY')}</p>
        </div>

        <h2 style="font-size: 16px; color: #333; margin-top: 20px; margin-bottom: 15px; font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 10px;">${
          strings.driverInfo
        }</h2>
       <div style="display: flex; align-items: center; margin-bottom: 20px;">
    ${
      payout?.driver_info?.image
        ? `<img src="${
            bucketUrl + payout.driver_info.image
          }" style="width: 50px; height: 50px; border-radius: 50%; margin-right: 10px; object-fit: cover;" />`
        : `<div style="
                width: 50px; 
                height: 50px; 
                border-radius: 50%; 
                margin-right: 10px; 
                background-color: #E5E7EB; /* Neutral gray background */
                color: #1F2937;           /* Dark gray text */
                display: flex; 
                align-items: center; 
                justify-content: center; 
                font-weight: 600; 
                font-size: 18px;
            ">
                ${payout?.driver_info?.first_name?.[0] || ''}${
            payout?.driver_info?.last_name?.[0] || ''
          }
            </div>`
    }
    <div>
        <p style="font-weight: 600; font-size: 14px; margin: 0; color: #111827;">
            ${payout?.driver_info?.first_name} ${payout?.driver_info?.last_name}
        </p>
        <p style="font-size: 14px; color: #6c757d; margin: 4px 0;">Toyota 2026 Corolla (Saloon)</p>
        <span style="background-color: #E0E7FF; color: #4338CA; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; text-transform: capitalize;">${
          payout?.driver_info?.driver_type
        }</span>
    </div>
</div>

        <h2 style="font-size: 16px; color: #333; margin-top: 30px; margin-bottom: 15px; font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 10px;">${
          strings.transactionDetails
        }</h2>
        <div style="background-color: #f8f9fa; padding: 0 15px; border-radius: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                <span style="color: #6c757d; font-size: 14px;">${
                  strings.transactionID
                }</span>
                <span style="font-weight: 600; color: #333; font-size: 14px;">${
                  payout?.payout_id
                }</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                <span style="color: #6c757d; font-size: 14px;">${
                  strings.payoutDate
                }</span>
                <span style="font-weight: 600; color: #333; font-size: 14px;">${dayjs(
                  payout?.date,
                ).format('DD-MM-YYYY')}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                <span style="color: #6c757d; font-size: 14px;">${
                  strings.amount
                }</span>
                <span style="font-weight: 600; color: #333; font-size: 14px;">${
                  companySettings.currency == strings.USD
                    ? strings.USD
                    : strings.GBP
                }${payout?.amount}.00</span>
            </div>
             <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                <span style="color: #6c757d; font-size: 14px;">${
                  strings.paymentType
                }</span>
                <span style="font-weight:600; color:#333; font-size:14px; text-transform:capitalize;">
                  ${
                    payout?.payment_method == 'check'
                      ? 'cheque'
                      : payout?.payment_method
                  }
                  </span>

            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0;">
                <span style="color: #6c757d; font-size: 14px;">${
                  strings.status
                }</span>
                <span style="background-color: #D1FAE5; color: #065F46; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;">${
                  strings.paid
                }</span>
            </div>
        </div>

       ${
         !!payout?.note
           ? ` <h2 style="font-size: 16px; color: #333; margin-top: 30px; margin-bottom: 10px; font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 10px;">${strings.note}</h2>
        <div style="background-color: #f8f9fa; padding: 15px; border-radius: 8px;">
            <p style="font-size: 14px; color: #6c757d; margin: 0;">${payout?.note}</p>
        </div>`
           : ''
       }

    </div>

</body>
</html>`;
};
