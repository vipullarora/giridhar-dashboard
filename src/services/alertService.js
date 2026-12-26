import apiClient from './apiClient';

// Mock flood prediction data - will be replaced by backend data
const MOCK_FLOOD_PREDICTIONS = [
    {
        id: 'mock_1',
        name: 'Ganges River - Murshidabad',
        location: 'Murshidabad District',
        lat: 24.2,
        lng: 88.3,
        severity: 'High',
        description: 'Moderate flood risk due to heavy rainfall in upstream regions',
        waterLevel: 65.8,
        waterLevelThreshold: 70.0,
        rainfall: 240.5,
        temperature: 28.3,
        riskScore: 72,
        timestamp: new Date().toISOString(),
        basin: 'Ganges Basin'
    },
    {
        id: 'mock_2',
        name: 'Teesta River - Jalpaiguri',
        location: 'Jalpaiguri District',
        lat: 26.5,
        lng: 88.7,
        severity: 'Moderate',
        description: 'Elevated water levels observed. Monitoring ongoing',
        waterLevel: 58.2,
        waterLevelThreshold: 70.0,
        rainfall: 185.3,
        temperature: 26.1,
        riskScore: 58,
        timestamp: new Date().toISOString(),
        basin: 'Teesta Basin'
    },
    {
        id: 'mock_3',
        name: 'Damodar River - Asansol',
        location: 'Bardhaman District',
        lat: 23.68,
        lng: 86.95,
        severity: 'Moderate',
        description: 'Water levels rising due to upstream dam releases',
        waterLevel: 52.4,
        waterLevelThreshold: 70.0,
        rainfall: 156.8,
        temperature: 29.5,
        riskScore: 48,
        timestamp: new Date().toISOString(),
        basin: 'Damodar Basin'
    },
    {
        id: 'mock_4',
        name: 'Hooghly River - Howrah',
        location: 'Howrah District',
        lat: 22.6,
        lng: 88.3,
        severity: 'Low',
        description: 'Water levels stable. No immediate flood risk',
        waterLevel: 42.1,
        waterLevelThreshold: 70.0,
        rainfall: 95.2,
        temperature: 30.2,
        riskScore: 32,
        timestamp: new Date().toISOString(),
        basin: 'Ganges Basin'
    },
    {
        id: 'mock_5',
        name: 'Mahananda River - Siliguri',
        location: 'Darjeeling District',
        lat: 26.8,
        lng: 88.4,
        severity: 'High',
        description: 'High water levels detected. Evacuation advisory issued',
        waterLevel: 68.9,
        waterLevelThreshold: 70.0,
        rainfall: 320.1,
        temperature: 24.8,
        riskScore: 78,
        timestamp: new Date().toISOString(),
        basin: 'Mahananda Basin'
    }
];

const PREDICTION_LOCATIONS = {
    pred_ganges_kolkata_001: { lat: 22.5726, lng: 88.3639 },
    pred_teesta_jalpaiguri_002: { lat: 26.5167, lng: 88.7167 },
    pred_damodar_asansol_003: { lat: 23.6739, lng: 86.9524 },
    pred_hooghly_howrah_004: { lat: 22.5958, lng: 88.2636 },
    pred_torsa_coochbehar_005: { lat: 26.325, lng: 89.45 },
    pred_bhagirathi_murshidabad_006: { lat: 24.1751, lng: 88.2803 },
    pred_sundarbans_southday24_007: { lat: 21.8079, lng: 88.7614 },
    pred_mahananda_malda_008: { lat: 25.0096, lng: 88.141 },
    pred_damodar_bankura_009: { lat: 23.2324, lng: 87.0715 },
    pred_rupnarayan_westmidnapore_010: { lat: 22.4292, lng: 87.32 }
};

const normalizeAlert = (alert, index) => {
    const coordinates = PREDICTION_LOCATIONS[alert.predictionId] || {};
    return {
        ...alert,
        id: alert.id ?? `alert-${index + 1}`,
        name: alert.name ?? alert.title ?? alert.location ?? 'Flood alert',
        type: alert.type ?? 'FLOOD_WARNING',
        severity: alert.severity ?? alert.level ?? 'Moderate',
        description: alert.description ?? alert.message ?? '',
        lat: alert.lat ?? coordinates.lat,
        lng: alert.lng ?? alert.lon ?? coordinates.lng
    };
};

const alertService = {
    // Get all active alerts
    getAlerts: async (params) => {
        try {
            const response = await apiClient.get('/alerts/generate', { params });
            const alerts = Array.isArray(response)
                ? response
                : response?.alerts ?? response?.data ?? [];
            return { ...response, data: alerts.map(normalizeAlert) };
        } catch (error) {
            console.warn('Backend unavailable, using mock flood prediction data:', error.message);
            // Return mock data when backend is unavailable
            return {
                data: MOCK_FLOOD_PREDICTIONS,
                message: 'Using mock flood prediction data (backend unavailable)'
            };
        }
    },

    // Get details of a specific alert
    getAlertById: async (id) => {
        try {
            return await apiClient.get(`/alerts/${id}`);
        } catch (error) {
            console.warn('Backend unavailable, searching mock data:', error.message);
            // Search in mock data
            const alert = MOCK_FLOOD_PREDICTIONS.find(a => a.id === id);
            if (alert) {
                return alert;
            }
            return Promise.reject(error);
        }
    }
};

export default alertService;

