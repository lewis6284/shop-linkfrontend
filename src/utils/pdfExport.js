import { getImageUrl } from '../utils/imageUrl';
import companySettingService from '../services/companySettingService';
import api from '../services/api';

const cleanValue = (value) => String(value || '').trim();

export const getPrintableCompanyInfo = async (shopInfo = {}) => {
    let settings = null;
    try {
        const response = await companySettingService.getAll();
        settings = Array.isArray(response) ? response[0] : response;
    } catch (error) {
        console.warn('Company settings could not be loaded for PDF export', error);
    }

    const companyName = cleanValue(settings?.company_name) || cleanValue(shopInfo?.name) || 'ShopLink';

    return {
        name: companyName,
        address: cleanValue(shopInfo?.address),
        phone: cleanValue(settings?.phone) || cleanValue(shopInfo?.phone),
        nif: cleanValue(settings?.nif),
        rc: cleanValue(settings?.rc),
        stamp_url: cleanValue(settings?.stamp_url),
        logo_url: cleanValue(shopInfo?.logo_url)
    };
};

export const getCompanyIdentityLines = (companyInfo = {}, { includeLegal = true } = {}) => {
    const lines = [];
    if (companyInfo.address) lines.push(`Address: ${companyInfo.address}`);
    if (companyInfo.phone) lines.push(`Phone: ${companyInfo.phone}`);
    if (includeLegal && companyInfo.nif) lines.push(`NIF: ${companyInfo.nif}`);
    if (includeLegal && companyInfo.rc) lines.push(`RC: ${companyInfo.rc}`);
    return lines;
};

const downloadPdfBlob = async (url, fileName) => {
    const response = await api.get(url, { responseType: 'blob' });
    const blob = response.data;
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
};

const postPdfBlob = async (url, payload, fileName) => {
    const response = await api.post(url, payload, { responseType: 'blob' });
    const blob = response.data;
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
};

export const exportReceiptToPDF = async (receiptData) => {
    const fileName = `Receipt-${receiptData?.receipt_number || 'receipt'}.pdf`;
    await postPdfBlob('/reports/generate-pdf', {
        type: 'receipt',
        title: 'Payment Receipt',
        data: receiptData,
        periodLabel: receiptData?.date || new Date().toISOString().split('T')[0]
    }, fileName);
};

export const exportJournalToPDF = async (entries, societyName = "AL-SUWEDI") => {
    const fileName = `Journal_${new Date().toISOString().split('T')[0]}.pdf`;
    await postPdfBlob('/reports/generate-pdf', {
        type: 'journal',
        title: 'Financial Journal',
        data: entries,
        periodLabel: new Date().toISOString().split('T')[0]
    }, fileName);
};

export const exportProductsToPDF = async ({ products = [], shopInfo = {}, priceType = 'retail' }) => {
    const fileName = `Products_${new Date().toISOString().split('T')[0]}.pdf`;
    await postPdfBlob('/reports/generate-pdf', {
        type: 'products',
        title: 'Product Catalog',
        data: products,
        periodLabel: priceType
    }, fileName);
};

export const exportCreditsToPDF = async ({ credits = [], shopInfo = {}, filter = 'all' }) => {
    const fileName = `Credits_${new Date().toISOString().split('T')[0]}.pdf`;
    await postPdfBlob('/reports/generate-pdf', {
        type: 'credits',
        title: 'Credit Report',
        data: credits,
        periodLabel: filter
    }, fileName);
};
