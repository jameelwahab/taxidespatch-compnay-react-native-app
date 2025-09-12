import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Pressable,
  Alert,
  ScrollView,
  StyleSheet,
  ImageBackground,
  Linking,
  Dimensions,
  Share,
  Platform,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import RootView from '../../../components/RootView';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import MyHeader from '../../../components/MyHeader';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import StatView from '../../../components/StatView';
import { __styles } from './__styles';
import {
  bucketUrl,
  colors,
  defaultLocation,
  icons,
  statusColors,
} from '../../../utils';
import {
  IconButton,
  IconsBtnWithTitle,
  MyButton,
} from '../../../components/Buttons';
import OptionModal from '../../../components/OptionModal';
import routes from '../../../navigations/routes';
import CircleIconView from '../../../components/CircleIconView';
import { ASSIGN_DRIVER_TO_JOB, DELETE_JOB, JOB_DETAIL } from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import isObject from '../../../functions/isObject';
import EmptyView from '../../../components/EmptyView';
import dayjs from 'dayjs';
import { showSuccessToast } from '../../../functions/showToast';
import MyImage from '../../../components/MyImage';
import { status } from '../../../utils/constant';
import MapView, { Marker } from 'react-native-maps';
import CancelModal from './CancelModal';
import isArray from '../../../functions/isArray';
import ImageZoomer from '../../../components/ImageZoomer';
import { SEND_JOB_REQUEST } from '../../../DAL/jobs';
import UserAvatar from '../../../components/UserAvatar';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import share from 'react-native-share';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { viewDocument } from '@react-native-documents/viewer';
import RNFS from 'react-native-fs';

const { logo } = require('../../../assets/base64/logo');
const { menIcon } = require('../../../assets/base64/menIcon');
const { boyIcon } = require('../../../assets/base64/boyIcon');
const { bagIcon } = require('../../../assets/base64/bagIcon');
const { smLuggageIcon } = require('../../../assets/base64/smLuggageIcon');
const { lgLuggageIcon } = require('../../../assets/base64/lgLuggageIcon');
import adult from '../../../assets/icons/man.png';
import handBag from '../../../assets/icons/handbag.png';
import travelBag from '../../../assets/icons/luggage2.png';
import luggage from '../../../assets/icons/luggage1.png';
import child from '../../../assets/icons/boy.png';
import breakReference from '../../../functions/breakReference';

// Convert images to base64 for PDF generation (robust for Android/iOS)
const getBase64FromAsset = async asset => {
  try {
    const assetSource = Image.resolveAssetSource(asset);
    const uri = assetSource?.uri;

    if (!uri) {
      console.log('Asset URI is not available.');
      return '';
    }

    // Android: Use readFileRes as it's designed for resource URIs
    if (Platform.OS === 'android') {
      // Get the resource name (e.g., 'logo' from 'logo.png')
      const resourceName = assetSource.uri.split('/').pop().split('.')[0];
      console.log(resourceName, 'resourceName');
      try {
        const base64 = await RNFS.readFileRes(resourceName, 'base64');
        const mimeType = resourceName.toLowerCase().endsWith('png')
          ? 'image/png'
          : 'image/jpeg';
        return `data:${mimeType};base64,${base64}`;
      } catch (e) {
        console.log('RNFS.readFileRes failed:', e);
      }
    }

    // iOS & other cases: Try to read from the resolved URI directly
    if (uri.startsWith('file://')) {
      const base64 = await RNFS.readFile(uri.replace('file://', ''), 'base64');
      const mimeType = uri.toLowerCase().endsWith('png')
        ? 'image/png'
        : 'image/jpeg';
      return `data:${mimeType};base64,${base64}`;
    }

    // Fallback for network or other URIs
    console.log('Falling back to direct URI:', uri);
    return uri;
  } catch (error) {
    console.log('Error converting asset to base64:', error);
    return Image.resolveAssetSource(asset)?.uri;
  }

  // try {
  //   const assetSource = Image.resolveAssetSource(asset);
  //   const uri = assetSource?.uri || '';
  //   // console.log('Converting asset to base64:', uri);

  //   const isPng = uri.toLowerCase().includes('.png');
  //   const mimeType = isPng ? 'image/png' : 'image/jpeg';

  //   // iOS and some Android builds provide a file:// URI which can be read directly
  //   if (uri.startsWith('file://')) {
  //     const base64 = await RNFS.readFile(uri.replace('file://', ''), 'base64');
  //     return `data:${mimeType};base64,${base64}`;
  //   }

  //   // Android drawable resource URI (res:/ or android.resource://)
  //   // Try RNFS.readFileRes with the resource name when possible
  //   if (uri.startsWith('res:/') || uri.startsWith('android.resource://')) {
  //     // Derive a plausible resource name (without extension) from the last path segment
  //     const last = uri.split('/').pop() || '';
  //     const resourceCandidate = last.replace(/\.[a-zA-Z0-9]+$/, '');
  //     try {
  //       const base64 = await RNFS.readFileRes(resourceCandidate);
  //       return `data:${mimeType};base64,${base64}`;
  //     } catch (e) {
  //       console.log('readFileRes fallback failed for', resourceCandidate, e);
  //     }
  //   }

  //   // Some Android builds return asset:/ URIs; try reading via BlobUtil as a last resort
  //   try {
  //     const base64 = await ReactNativeBlobUtil.fs.readFile(uri, 'base64');
  //     return `data:${mimeType};base64,${base64}`;
  //   } catch (e2) {
  //     console.log('BlobUtil read fallback failed for', uri, e2);
  //   }

  //   // Final fallback: return the resolved URI (RNHTMLtoPDF may handle on iOS)
  //   return uri;
  // } catch (error) {
  //   console.log('Error converting asset to base64:', error);
  //   return Image.resolveAssetSource(asset).uri;
  // }
};

// Initialize base64 URIs
let logoUri, childUri, adultUri, handBagUri, travelBagUri, luggageUri;

// Convert all icons to base64
const initializeBase64Icons = async () => {
  try {
    console.log('Initializing base64 icons for PDF generation...');
    logoUri = logo;
    childUri = await getBase64FromAsset(child);
    adultUri = await getBase64FromAsset(adult);
    handBagUri = await getBase64FromAsset(handBag);
    travelBagUri = await getBase64FromAsset(travelBag);
    luggageUri = await getBase64FromAsset(luggage);

    console.log('Base64 icons initialized successfully');
    console.log('Logo URI type:', logoUri?.substring(0, 20));
    console.log('Child URI type:', childUri?.substring(0, 20));
  } catch (error) {
    console.log('Error initializing base64 icons:', error);
    // Fallback to original URIs if base64 conversion fails
    // logoUri = Image.resolveAssetSource(logo).uri;
    // childUri = Image.resolveAssetSource(child).uri;
    // adultUri = Image.resolveAssetSource(adult).uri;
    // handBagUri = Image.resolveAssetSource(handBag).uri;
    // travelBagUri = Image.resolveAssetSource(travelBag).uri;
    // luggageUri = Image.resolveAssetSource(luggage).uri;
    console.log('Using fallback URIs for icons');
  }
};

const imageSize = (Dimensions.get('window').width - 55) / 4;
const JobDetail = ({ navigation, route }) => {
  const { jobId, callback } = route?.params;
  const ref_options = useRef();
  const ref_cancelModal = useRef();
  const [driver, setDriver] = useState(undefined);
  const [job, setJob] = useState(undefined);
  const [loader, setLoader] = useState(false);
  const [selectedImg, setSelectedImg] = useState({
    isVisible: false,
    img: [],
    index: 0,
  });

  const callbackForThisScreen = (jobId, job) => {
    callback?.(jobId, job);
    setJob(job);
  };

  const getJobDetail = async () => {
    const res = await JOB_DETAIL({
      navigation,
      jobId: jobId,
    });
    if (res.code == 200) {
      setJob(res.job);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  useEffect(() => {
    setLoader(true);
    getJobDetail();
  }, []);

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

  const deleteJob = async () => {
    setLoader(true);
    const res = await DELETE_JOB({ navigation, jobId: jobId });
    if (res.code == 200) {
      showSuccessToast(res?.message);
      setLoader(false);
      navigation.goBack();
      route?.params?.callback?.(jobId);
    } else {
      setLoader(false);
    }
  };

  const assignDriverToJob = async driver => {
console.log(driver,"driver to assign")
    setLoader(true);
    const res = await SEND_JOB_REQUEST({
      navigation,
      jobId: jobId,
      driverId: driver?.driver_type == "external" ? driver?._id : driver?.user_id,
    });
    if (res.code == 200) {
      if (driver?.driver_type == "external") {
        let njob = {
          ...job,
          external_driver_info: {
            name: driver?.first_name + " " + driver?.last_name,
            vehical_number: driver?.vehicle_id?.plate_number,
            contact_number: driver?.contact_number,
            address: driver?.address,
            _id: driver?._id
          }
        }
        callback?.(jobId, job);
        setJob(njob);
      } else {
        callback?.(jobId, res?.job);
        navigation.goBack()
      }
      showSuccessToast(res?.message);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  const onDriverSelect = driver => {
    assignDriverToJob(driver);
  };

  function pdfShareAlert() {
    Alert.alert('Alert', `Are you sure you want to download the PDF?`, [
      { text: 'No' },
      { text: 'Yes', onPress: createAndSharePDF },
    ]);
  }

  console.log(job, 'job');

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
          <img src="${logo}" />
          <h1>${job?.company_info?.name}</h1>
        </div>

        <div class="details-section">
          <div class="details-card">
            <div class="card-heading">Job Details</div>
            <div class="info-grid">
            ${!!job?.name
      ? `<div class="info-item">
                <h2>Reference</h2>
                <p>${job?.name}</p>
              </div>`
      : ''
    }
              <div class="info-item">
                <h2>Job Fare (£)</h2>
                <p>${job?.job_fare}</p>
              </div>
              <div class="info-item">
                <h2>Driver's Fare (£)</h2>
                <p>${job?.driver_fare}</p>
              </div>
              <div class="info-item">
                <h2>Payment</h2>
                <p>${job?.payment_method
      ? job?.payment_method.charAt(0).toUpperCase() +
      job.payment_method.slice(1)
      : ''
    }</p>
              </div>
              <div class="info-item">
               <h2>Date</h2>
                <p>${dayjs(job?.createdAt).format('MMM DD, YYYY')}</p>
              </div>
           

               
            </div>
               ${!!job?.description
      ? `<div class="info-item">
                <h2>Detail</h2>
                <p>${job?.description}</p>
              </div>`
      : ''
    }

          </div>

          ${job?.is_manual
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
                      <p>${job?.external_driver_info?.contact_number || ''}</p>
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
                      <p>${job?.driver_info?.first_name || ''} ${job?.driver_info?.last_name || ''
        }</p>
                    </div>
                    ${!!job?.driver_info?.contact_number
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
                <div class="route-icon-circle ${item.purpose === 'pickup' ? 'icon-a' : 'icon-b'
          }">
                  ${alphabets[index]}
                </div>
              </div>
              <div class="route-card">
                <div class="route-content">
                  <div class="route-header-row">
                    <div class="route-title">${item.purpose === 'pickup'
            ? 'Pickup Location'
            : 'Drop-off Location'
          }</div>
                    ${item.purpose === 'pickup'
            ? `<div class="route-datetime">${dayjs(
              item.date,
            ).format('MMM DD, YYYY')}, ${item.time}</div>`
            : ''
          }
                  </div>
                  <div class="route-address">
                    <span>📍 ${item.location?.address || 'N/A'}</span>
                  </div>
                  ${item.contact_number
            ? `<div class="route-contact">Contact: ${item.contact_number}</div>`
            : ''
          }
                  ${item.note
            ? `<div class="route-note">Note: ${item.note}</div>`
            : ''
          }
                  ${item.purpose == 'pickup'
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
          <p>© ${new Date().getFullYear()} <span class="footer-company-name">${job?.company_info?.name
    }</span>. All rights reserved.</p>
        </div>
      </div>
    </body>
  </html>`;

  async function createAndSharePDF() {
    setLoader(true);
    try {
      let options = {
        html: pdfHtml,
        fileName: 'Statement',
        directory: 'Documents',
      };

      let file = await RNHTMLtoPDF.convert(options);
      console.log(file, 'file');
      if (Platform.OS === 'android') {
        try {
          let res = await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
            {
              name: options.fileName + '.pdf',
              parentFolder: '',
              mimeType: 'application/pdf',
            },
            'Download', // Media Collection to store the file in ("Audio" | "Image" | "Video" | "Download")
            file.filePath, // Path to the file being copied in the apps own storage
          );
          console.log(res, 'android success copy');
          if (res) {
            showSuccessToast('PDF download successfully!', 'Success');
            const resolvedUri =
              typeof res === 'string' ? res : res?.uri || res?.path;
            if (resolvedUri) {
              await viewDocument({
                uri: resolvedUri,
                mimeType: 'application/pdf',
                headerTitle: options.fileName + '.pdf',
                grantPermissions: 'read',
              });
            } else {
              console.log('Could not resolve URI for viewer');
            }
          }
        } catch (e) {
          console.log(e, 'android error copy');
        }
      } else if (Platform.OS == 'ios') {
        console.log('ios______');
        try {
          const shareOptions = {
            url: `file://${file.filePath}`,
          };
          await share.open(shareOptions);

          console.log('PDF shared successfully:', file.filePath);
        } catch (error) {
          console.log('Error while sharing:', error);
        }
      }
    } catch (error) {
      console.log('Error generating PDF:', error);
      setLoader(false);
    } finally {
      setLoader(false);
    }
  }

  const onSelect = item => {
    const { value } = item;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'edit') {
        navigation.navigate(routes?.addJob, {
          job: job,
          callback: callbackForThisScreen,
        });
      } else if (value == 'delete') {
        Alert.alert('Delete', 'Are you sure you want to delete this job', [
          { text: 'No' },
          { text: 'Yes', onPress: deleteJob },
        ]);
      } else if (value == 'cancel') {
        ref_cancelModal?.current?.openModal(jobId);
      } else if (value == 'preview') {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: pdfHtml,
        });
      } else if (value == 'download') {
        pdfShareAlert();
      }
    }, 400);
  };

  const detailView = (icon, title, value, isCapitalize = true) => {
    return (
      <Row marginTop={10} alignItems="center">
        {/* <View style={{height:20,width:20,backgroundColor:colors.secondary,alignItems:"center",justifyContent:"center",borderRadius:20/2}} >
				{icon(colors.white,12)}
				</View> */}
        <Flex mt={0} ml={0}>
          <Regular fontSize={12} fontFamily="B">
            {title}
          </Regular>
          <Description
            style={{ textTransform: isCapitalize ? 'capitalize' : 'none' }}
            fontSize={12}>
            {value}
          </Description>
        </Flex>
      </Row>
    );
  };

  const routeView = (item, index) => {
    return (
      <View style={{ width: 20, marginRight: 5, alignItems: 'center' }}>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor: index == 0 ? colors.lightBG : colors.icons,
            flex: 1,
          }}
        />
        <View
          style={{
            width: 20,
            height: 20,
            backgroundColor: item?.purpose == 'pickup' ? '#428D4D' : '#D73131',
            borderRadius: 20 / 2,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Regular fontSize={13} color={colors.white} fontFamily="B">
            {alphabets[index]}
          </Regular>
        </View>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor:
              index == job?.job_routes.length - 1
                ? colors.lightBG
                : colors.icons,
            flex: 1,
          }}
        />
      </View>
    );
  };

  const driverView = () => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          {job?.driver_info?.image != null ? (
            <MyImage
              source={{ uri: bucketUrl + job?.driver_info?.image }}
              style={{ width: 40, height: 40 }}
              imageStyle={{ borderRadius: 40 / 2 }}
            />
          ) : (
            <UserAvatar
              first_name={job?.driver_info?.first_name}
              last_name={job?.driver_info?.last_name}
              width={40}
              height={40}
              size={15}
            />
          )}

          <Flex flex={1} ml={10}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(routes?.driverDetail, {
                  driverId: job?.driver_info?.driver_id,
                  edit: false,
                });
              }}>
              <Title fontSize={14} color={colors.primary}>
                {job?.driver_info?.first_name +
                  ' ' +
                  job?.driver_info?.last_name}
              </Title>
              <Row alignItems="center">
                <Regular fontSize={10} fontFamily="S" style={{}}>
                  {job?.vehicle_info?.make +
                    ' ' +
                    job?.vehicle_info?.variant +
                    ' ' +
                    job?.vehicle_info?.model +
                    ' '}
                </Regular>
                <Description fontSize={10}>
                  ({job?.vehicle_category_info?.name})
                </Description>
              </Row>
            </TouchableOpacity>
          </Flex>

          {(job?.job_status == 'assigned' ||
            job?.job_status == 'pending' ||
            job?.job_status == 'waiting') && (
              <View style={{ justifyContent: 'center' }}>
                <IconsBtnWithTitle
                  style={{
                    marginTop: 0,
                    paddingVertical: 8,
                    paddingHorizontal: 10,
                  }}
                  noShadow
                  nofloating
                  icon={() => icons.change(colors.white, 15)}
                  handlePress={() => {
                    console.log(job, "job")
                    navigation.navigate(routes?.selectDriver, {
                      driverId: job?.driver_info?._id,
                      onDriverSelect,
                      jobId,
                      vehicalCatId: job?.vehicle_category_info,
                    })
                  }}
                  title={'Change'}
                />
              </View>
            )}
        </Row>
      </View>
    );
  };

  const externalDriverView = () => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          <UserAvatar first_name={job?.external_driver_info.name} />
          <Flex flex={1} ml={10}>
            <View>
              <Title fontSize={14} color={colors.primary}>
                {job?.external_driver_info?.name}
              </Title>
              <Row alignItems="center">
                <Regular fontSize={12} fontFamily="S">
                  {job?.external_driver_info?.vehical_number}
                </Regular>
                <Description>
                  ({job?.external_driver_info?.address})
                </Description>
              </Row>
              <Description>
                {job?.external_driver_info?.contact_number}
              </Description>
            </View>
          </Flex>
          {job?.job_status == 'assigned' && (
            <View style={{ justifyContent: 'center' }}>
              <IconsBtnWithTitle
                style={{
                  marginTop: 0,
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                }}
                noShadow
                nofloating
                icon={() => icons.change(colors.white, 15)}
                handlePress={() =>
                  navigation.navigate(routes?.selectDriver, {
                    driver,
                    onDriverSelect,
                    jobId,
                    vehicalCatId: job?.vehicle_category_info,
                  })
                }
                title={'Change'}
              />
            </View>
          )}
        </Row>
      </View>
    );
  };

  const jobCompletedView = () => {
    return (
      <Flex mt={10}>
        <Row alignItems="center" justifyContent="space-between">
          <Title>{`Driver Remarks`}</Title>
        </Row>
        <View style={[__styles.profile_container, { marginTop: 5 }]}>
          <Title fontSize={12} fontFamily="B">
            Notes
          </Title>
          <Description>{job?.feedback?.note}</Description>

          {isArray(job?.feedback?.images) && (
            <Flex>
              <Title fontSize={12} fontFamily="B" marginTop={10}>
                {'Attachments'}
              </Title>
              <Row marginTop={5} flexWrap="wrap">
                {job?.feedback?.images.map((item, index) => (
                  <Pressable
                    key={index}
                    onPress={() =>
                      setSelectedImg({
                        isVisible: true,
                        img: job?.feedback?.images,
                        index,
                      })
                    }
                    style={{
                      height: imageSize,
                      width: imageSize,
                      borderRadius: 10,
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: colors.primary + 22,
                      marginRight: (index + 1) % 4 == 0 ? 0 : 5,
                      marginTop: 5,
                    }}>
                    <MyImage
                      key={index}
                      source={{ uri: bucketUrl + item }}
                      style={{ width: '100%', height: '100%' }}
                    />
                  </Pressable>
                ))}
              </Row>
            </Flex>
          )}
        </View>
      </Flex>
    );
  };

  const jobStatus = () => {
    return (
      <Flex mt={10}>
        <Regular fontSize={12} fontFamily="B">
          {'Status'}
        </Regular>
        <View
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: 8,
            paddingVertical: 1,
            backgroundColor: statusColors[job?.job_status]?.bg,
            borderRadius: 10,
          }}>
          <Description
            style={{ textTransform: 'capitalize' }}
            fontFamily="B"
            color={statusColors[job?.job_status]?.text}>
            {/* {job?.job_status == 'waiting'
              ? 'Waiting Approval'
              : job?.job_status} */}
            {/* {job?.job_status} */}
            {job?.job_status === 'waiting'
              ? 'Waiting Approval'
              : job?.job_status == 'passenger_not_available'
                ? 'No Show'
                : job?.job_status}
          </Description>
          {job?.action_info?.action_by == '1' && (
            <Description
              fontSize={10}
              style={{
                textAlign: 'center',
                color: colors.white,
                fontStyle: 'italic',
              }}>
              By Self
            </Description>
          )}

          {/* <Text style={{fontSize: 10,fontFamily:""}}>By Admin</Text> */}
        </View>
      </Flex>
    );
  };

  const trackView = () => {
    return (
      <Flex mt={10}>
        <Row alignItems="center" justifyContent="space-between">
          <Title>{'Driver Status'}</Title>
        </Row>

        <View style={[__styles.profile_container, { marginTop: 5 }]}>
          <Row>
            <Flex flex={0.3}>
              <Regular fontFamily="B">
                {dayjs(job?.job_tracking?.date).format('hh:mm A')}
              </Regular>
              <Regular>
                {dayjs(job?.job_tracking?.date).format('MMM DD')}
              </Regular>
            </Flex>
            <Flex flex={0.7}>
              <Row>
                <Flex flex={1}>
                  <Regular fontFamily="B">
                    {job?.job_tracking?.route_status == 'heading_toward' ||
                      job?.job_tracking?.route_status == 'reached'
                      ? status[
                      job?.job_tracking?.route_status +
                      '_' +
                      job?.job_tracking?.route?.purpose
                      ]
                      : status[job?.job_tracking?.route_status]}
                  </Regular>
                  <Regular>{job?.job_tracking?.location?.address}</Regular>
                </Flex>
              </Row>
            </Flex>
          </Row>
        </View>

        <Flex alignItems="flex-end">
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(routes?.tracking, { jobId: jobId })
            }
            style={{ padding: 5 }}>
            <Regular color={colors.primary} fontFamily="B" underlined>
              View all history
            </Regular>
          </TouchableOpacity>
        </Flex>

        {(job?.job_status == 'completed' ||
          job?.job_status == 'passenger_not_available') &&
          (!!job?.feedback?.note || isArray(job?.feedback?.images)) &&
          jobCompletedView()}

        {job?.job_status == 'live' && (
          <>
            <Row
              marginTop={15}
              alignItems="center"
              justifyContent="space-between">
              <Title>{"Driver's Location"}</Title>
            </Row>

            <Pressable
              onPress={() =>
                navigation.navigate(routes?.driverTracking, {
                  jobId: jobId,
                  location: job?.driver_current_location,
                  callback: (location, jobId) => {
                    console.log(location, jobId, 'callback ƒlocation');
                    if (jobId == job?._id) {
                      setJob({ ...job, driver_current_location: location });
                    }
                  },
                })
              }
              style={{
                marginTop: 5,
                height: 120,
                borderRadius: 10,
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: colors.primary + '22',
              }}>
              <MapView
                style={StyleSheet.absoluteFillObject}
                region={
                  isObject(job?.driver_current_location)
                    ? {
                      latitude: job?.driver_current_location?.lat,
                      longitude: job?.driver_current_location?.lng,
                      latitudeDelta: 0.01,
                      longitudeDelta: 0.01,
                    }
                    : defaultLocation
                }>
                {isObject(job?.driver_current_location) && (
                  <Marker
                    coordinate={{
                      latitude: job?.driver_current_location?.lat,
                      longitude: job?.driver_current_location?.lng,
                    }}
                    image={require('../../../assets/icons/carpin.png')}
                  />
                )}
              </MapView>
            </Pressable>
          </>
        )}
      </Flex>
    );
  };

  const isJobisOnPendingOrAssigned = () => {
    return (
      (isObject(job) && job?.job_status == 'pending') ||
      job?.job_status == 'assigned' ||
      job?.job_status == 'waiting'
    );
  };

  const cancelReasonView = () => {
    if (job?.job_status == 'cancelled' && !!job?.note) {
      return (
        <Row marginTop={10} alignItems="center">
          <Flex mt={0} ml={0}>
            <Regular fontSize={12} color={colors.dropPointer} fontFamily="B">
              {/* {'Cancellation Reason'} */}
              {'Cancel Reason'}
            </Regular>
            <Description
              style={{ fontStyle: 'italic' }}
              color={colors.dropPointer}
              fontSize={12}>
              {job?.note}
            </Description>
          </Flex>
        </Row>
      );
    } else return null;
  };

  const filterTheOptions = () => {
    let nlist = [...optionList];

    if (!isJobisOnPendingOrAssigned()) {
      nlist = nlist.filter(x => x?.showAllTime == true);
    }

    return nlist;
  };

  return (
    <RootView paddingHorizontal={10}>
      <MyHeader
        title="Job Overview"
        rightIcon={() => icons.threeDots(colors.white, 13)}
        rightIconOnPress={() =>
          ref_options?.current?.openModal(filterTheOptions())
        }
      />
      <Flex flex={1}>
        {isObject(job) ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            {isObject(job?.driver_info) &&
              (job?.job_status == 'live' ||
                job?.job_status == 'completed' ||
                job?.job_status == 'passenger_not_available') &&
              trackView()}

            {(isObject(job?.driver_info) ||
              job?.job_status == 'pending' ||
              job?.job_status == 'completed' ||
              job?.job_status == 'cancelled' ||
              job?.job_status == 'assigned') && (
                <Flex mt={15}>
                  <Row alignItems="center" justifyContent="space-between">
                    <Title
                      style={{ marginBottom: isObject(job?.driver_info) ? 5 : 0 }}>
                      {isObject(job?.driver_info) ||
                        isObject(job?.external_driver_info)
                        ? 'Assigned Driver'
                        : 'Assign Driver'}
                    </Title>
                  </Row>
                </Flex>
              )}

            {/* {isObject(job?.driver_info) ? (
              driverView()
            ) : job?.job_status == 'pending' ||
              job?.job_status == 'assigned' ? (
              <Flex>
                <View style={{paddingHorizontal: 10}}>
                  <Pressable
                    onPress={() =>
                      navigation.navigate(routes?.selectDriver, {
                        onDriverSelect,
                        jobId,
                      })
                    }
                    style={__styles.addView}>
                    {icons.plus(colors.white)}
                    <Title color={colors.white}>{'Select Driver'}</Title>
                  </Pressable>
                </View>
              </Flex>
            ) : null} */}
            {isObject(job?.driver_info) ? (
              driverView()
            ) : isObject(job?.external_driver_info) ? (
              externalDriverView()
            ) : job?.job_status == 'pending' ||
              job?.job_status == 'assigned' ? (
              <Flex>
                <View style={{ paddingHorizontal: 10 }}>
                  <Pressable
                    onPress={() =>
                      navigation.navigate(routes?.selectDriver, {
                        onDriverSelect,
                        jobId,
                        vehicalCatId: job?.vehicle_category_info,
                      })
                    }
                    style={__styles.addView}>
                    {icons.plus(colors.white)}
                    <Title color={colors.white}>{'Select Driver'}</Title>
                  </Pressable>
                </View>
              </Flex>
            ) : null}

            {/* <Title>{"Ava Thompson"}</Title> */}

            <Flex mt={15}>
              <Title>{'Job Information'}</Title>
            </Flex>

            <View style={__styles.taskView}>
              {!!job?.name && <Title fontSize={20}>{job?.name}</Title>}

              <Row
                marginTop={5}
                alignItems="center"
                justifyContent="space-between">
                <Row alignItems="center">
                  {icons.clock(colors.secondary, 15)}
                  <Flex ml={3}>
                    <Regular>
                      {dayjs(
                        job?.job_routes.find(x => x?.purpose == 'pickup')?.date,
                      ).format('MMM DD, YYYY') +
                        ' ' +
                        job?.job_routes.find(x => x?.purpose == 'pickup')?.time}
                    </Regular>
                  </Flex>
                </Row>
                {/* <TouchableOpacity
                  style={{
                    height: 25,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Regular color={colors.primary} fontFamily="B" underlined>
                    PDF
                  </Regular>
                  <Row style={{gap: 10}} alignItems="center">
                    <TouchableOpacity
                      style={__styles.btn_wrapper}
                      onPress={() =>
                        navigation.navigate(routes.prereviewPdf, {
                          title: 'PDF Prereview',
                          url: pdfHtml,
                        })
                      }>
                      {icons.eyeOpen(colors.icon, 16)}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={__styles.btn_wrapper}
                      onPress={() => pdfShareAlert()}>
                      {icons.download(colors.icon, 16)}
                    </TouchableOpacity>
                  </Row>
                </TouchableOpacity> */}
              </Row>

              {cancelReasonView()}

              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(icons.pound, 'Job Fare (£)', job?.job_fare)}
                </Flex>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    'Car Type',
                    job?.vehicle_category_info?.name,
                  )}
                </Flex>
              </Row>
              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    "Driver's Fare (£)",
                    job?.driver_fare,
                  )}
                </Flex>
                <Flex flex={1}>{jobStatus()}</Flex>
              </Row>

              {detailView(icons.pound, 'Payment', job?.payment_method)}
              {!!job?.description &&
                detailView(icons.pound, 'Detail', job?.description, false)}
              {/* {detailView(icons.pound, 'Detail', job?.description, false)} */}
              {/* 
              <Flex mt={10}>


                <Regular fontSize={12} fontFamily="B">
                  Pdf
                </Regular>

                <Row marginTop={5} style={{gap: 10}} alignItems="center">
                  <TouchableOpacity
                    style={__styles.btn_wrapper}
                    onPress={() =>
                      navigation.navigate(routes.prereviewPdf, {
                        title: 'PDF Preview',
                        url: pdfHtml,
                      })
                    }>
                    <Row alignItems="center">
                      {icons.eyeOpen(colors.secondary, 14)}
                      <Flex ml={5}>
                        <Description fontFamily="B" color={colors.secondary}>
                          Preview
                        </Description>
                      </Flex>
                    </Row>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[__styles.btn_wrapper, {marginLeft: 10}]}
                    onPress={() => pdfShareAlert()}>
                    <Row alignItems="center">
                      {icons.download(colors.secondary, 14)}
                      <Flex ml={2}>
                        <Description fontFamily="B" color={colors.secondary}>
                          Download
                        </Description>
                      </Flex>
                    </Row>
                  </TouchableOpacity>
                </Row>
              </Flex> */}
            </View>

            <Row marginTop={15}>
              <Title>{'Routes'}</Title>
            </Row>
            <Flex mt={5}>
              {job?.job_routes.map((item, index) => {
                return (
                  <Row key={index}>
                    {routeView(item, index)}
                    <Flex flex={1}>
                      <Pressable style={[__styles.taskView, { padding: 10 }]}>
                        <Row>
                          <Flex flex={3} style={__styles.rightBox}>
                            <Row>
                              <Flex flex={1}>
                                <Title
                                  fontFamily="B"
                                  style={{ textTransform: 'capitalize' }}>
                                  {item?.purpose}
                                </Title>
                              </Flex>

                              {item.purpose == 'pickup' && (
                                <>
                                  <Regular
                                    color={colors.secondary}
                                    fontFamily="B">
                                    {dayjs(item?.date).format('MMM DD, YYYY') +
                                      ','}
                                  </Regular>

                                  <Flex ml={5}>
                                    <Regular
                                      color={colors.secondary}
                                      fontFamily="B">
                                      {item?.time}
                                    </Regular>
                                  </Flex>
                                </>
                              )}
                            </Row>

                            <Flex mt={5}>
                              <Row>
                                <View style={{ marginTop: 2 }}>
                                  {icons.location(
                                    item.purpose == 'pickup'
                                      ? colors.pickerPointer
                                      : colors.dropPointer,
                                    14,
                                  )}
                                </View>
                                <Regular fontSize={14} style={{ marginLeft: 2 }}>
                                  {item?.location?.address}
                                </Regular>
                              </Row>
                            </Flex>

                            <View style={{ marginTop: 5 }}>
                              <Row>
                                <Flex flex={1}>
                                  {item?.contact_number && (
                                    <Flex mt={2}>
                                      <Row
                                        style={{ marginRight: 10 }}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.phoneFilled(
                                              colors.primary,
                                              10,
                                            )
                                          }
                                          color={colors.primary}
                                          size={18}
                                        />
                                        <Flex ml={3}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.contact_number}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    </Flex>
                                  )}

                                  {!!item?.passenger_name && (
                                    <Flex mt={!!item?.contact_number ? 5 : 0}>
                                      <Row style={{ marginRight: 10 }} alignItems="center">
                                        <CircleIconView
                                          icon={() => icons.person(colors.primary, 10)}
                                          color={colors.primary}
                                          size={18}
                                        />
                                        <Flex ml={5}>
                                          <Regular fontFamily="M" color={colors.primary}>
                                            {item?.passenger_name}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    </Flex>
                                  )}
                                </Flex>

                                {item.purpose == 'pickup' && (
                                  <>
                                    {!!item?.person && (
                                      <Row alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.person(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_adults}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.person && (
                                      <Row
                                        style={{ marginLeft: 10 }}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.child(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_children}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_handbags && (
                                      <Row
                                        style={{ marginLeft: 10 }}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.handBag(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_handbags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_big_bags && (
                                      <Row
                                        style={{ marginLeft: 10 }}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.travelBag(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_big_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_xl_bags && (
                                      <Row
                                        style={{ marginLeft: 10 }}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.luggage(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_xl_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}
                                  </>
                                )}
                              </Row>
                            </View>

                            {item?.note && (
                              <View style={{ marginTop: 5 }}>
                                <Regular>
                                  <Regular
                                    fontFamily="B"
                                    color={colors.primary}>
                                    Note:{' '}
                                  </Regular>
                                  {item?.note}
                                </Regular>
                              </View>
                            )}
                          </Flex>
                        </Row>
                      </Pressable>
                    </Flex>
                  </Row>
                );
              })}
            </Flex>
            {/* <MyButton title="Sahre Bdf" style={{marginBottom: 20}} /> */}
          </ScrollView>
        ) : (
          !loader && <EmptyView />
        )}

        <MyLoader enable={loader} />
      </Flex>

      <OptionModal onSelect={onSelect} ref={ref_options} />
      <CancelModal ref={ref_cancelModal} callback={callbackForThisScreen} />
      <ImageZoomer
        visible={selectedImg.isVisible}
        list={selectedImg.img}
        closeModal={() => setSelectedImg({ isVisible: false, img: [] })}
      />
    </RootView>
  );
};

const optionList = [
  {
    title: 'Cancel',
    icon: () => icons.cross(colors.icon),
    value: 'cancel',
  },
  {
    title: 'Edit',
    icon: () => icons.edit2(colors.icon),
    value: 'edit',
  },

  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
  },
  {
    title: 'Preview Pdf',
    icon: () => icons.eyeOpen(colors.icon),
    value: 'preview',
    showAllTime: true,
  },
  {
    title: 'Download Pdf',
    icon: () => icons.download(colors.icon),
    value: 'download',
    showAllTime: true,
  },
];
export default JobDetail;
