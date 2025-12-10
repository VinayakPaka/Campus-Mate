// Comprehensive list of Indian Colleges and Universities with coordinates
export interface Campus {
  id: string;
  name: string;
  location: string;
  state: string;
  latitude: number;
  longitude: number;
  type: 'IIT' | 'NIT' | 'IIIT' | 'University' | 'Private' | 'School';
}

export const INDIAN_CAMPUSES: Campus[] = [
  // Scaler School of Technology
  {
    id: 'scaler-bangalore',
    name: 'Scaler School of Technology',
    location: 'Bangalore, Karnataka',
    state: 'Karnataka',
    latitude: 12.9716,
    longitude: 77.5946,
    type: 'School',
  },
  
  // IITs
  {
    id: 'iit-bombay',
    name: 'IIT Bombay',
    location: 'Powai, Mumbai',
    state: 'Maharashtra',
    latitude: 19.1334,
    longitude: 72.9133,
    type: 'IIT',
  },
  {
    id: 'iit-delhi',
    name: 'IIT Delhi',
    location: 'Hauz Khas, New Delhi',
    state: 'Delhi',
    latitude: 28.5449,
    longitude: 77.1928,
    type: 'IIT',
  },
  {
    id: 'iit-madras',
    name: 'IIT Madras',
    location: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    latitude: 12.9917,
    longitude: 80.2333,
    type: 'IIT',
  },
  {
    id: 'iit-kanpur',
    name: 'IIT Kanpur',
    location: 'Kalyanpur, Kanpur',
    state: 'Uttar Pradesh',
    latitude: 26.5123,
    longitude: 80.2329,
    type: 'IIT',
  },
  {
    id: 'iit-kharagpur',
    name: 'IIT Kharagpur',
    location: 'Kharagpur, West Bengal',
    state: 'West Bengal',
    latitude: 22.3149,
    longitude: 87.3105,
    type: 'IIT',
  },
  {
    id: 'iit-roorkee',
    name: 'IIT Roorkee',
    location: 'Roorkee, Uttarakhand',
    state: 'Uttarakhand',
    latitude: 29.8670,
    longitude: 77.8970,
    type: 'IIT',
  },
  {
    id: 'iit-guwahati',
    name: 'IIT Guwahati',
    location: 'Guwahati, Assam',
    state: 'Assam',
    latitude: 26.1902,
    longitude: 91.6924,
    type: 'IIT',
  },
  {
    id: 'iit-hyderabad',
    name: 'IIT Hyderabad',
    location: 'Kandi, Sangareddy',
    state: 'Telangana',
    latitude: 17.5937,
    longitude: 78.1203,
    type: 'IIT',
  },
  {
    id: 'iit-indore',
    name: 'IIT Indore',
    location: 'Simrol, Indore',
    state: 'Madhya Pradesh',
    latitude: 22.5200,
    longitude: 75.9200,
    type: 'IIT',
  },
  
  // NITs
  {
    id: 'nit-trichy',
    name: 'NIT Tiruchirappalli',
    location: 'Tiruchirappalli, Tamil Nadu',
    state: 'Tamil Nadu',
    latitude: 10.7599,
    longitude: 78.8149,
    type: 'NIT',
  },
  {
    id: 'nit-surathkal',
    name: 'NIT Karnataka (Surathkal)',
    location: 'Surathkal, Mangalore',
    state: 'Karnataka',
    latitude: 13.0116,
    longitude: 74.7946,
    type: 'NIT',
  },
  {
    id: 'nit-warangal',
    name: 'NIT Warangal',
    location: 'Warangal, Telangana',
    state: 'Telangana',
    latitude: 17.9888,
    longitude: 79.5316,
    type: 'NIT',
  },
  {
    id: 'nit-calicut',
    name: 'NIT Calicut',
    location: 'Kozhikode, Kerala',
    state: 'Kerala',
    latitude: 11.2588,
    longitude: 75.7804,
    type: 'NIT',
  },
  
  // IIITs
  {
    id: 'iiit-hyderabad',
    name: 'IIIT Hyderabad',
    location: 'Gachibowli, Hyderabad',
    state: 'Telangana',
    latitude: 17.4453,
    longitude: 78.3489,
    type: 'IIIT',
  },
  {
    id: 'iiit-bangalore',
    name: 'IIIT Bangalore',
    location: 'Electronic City, Bangalore',
    state: 'Karnataka',
    latitude: 12.8449,
    longitude: 77.6630,
    type: 'IIIT',
  },
  {
    id: 'iiit-allahabad',
    name: 'IIIT Allahabad',
    location: 'Jhalwa, Prayagraj',
    state: 'Uttar Pradesh',
    latitude: 25.4305,
    longitude: 81.7709,
    type: 'IIIT',
  },
  
  // Major Universities
  {
    id: 'du',
    name: 'Delhi University',
    location: 'North Campus, Delhi',
    state: 'Delhi',
    latitude: 28.6863,
    longitude: 77.2064,
    type: 'University',
  },
  {
    id: 'jnu',
    name: 'Jawaharlal Nehru University',
    location: 'New Delhi',
    state: 'Delhi',
    latitude: 28.5429,
    longitude: 77.1702,
    type: 'University',
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    state: 'Rajasthan',
    latitude: 28.3640,
    longitude: 75.5877,
    type: 'Private',
  },
  {
    id: 'vit-vellore',
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    state: 'Tamil Nadu',
    latitude: 12.9699,
    longitude: 79.1555,
    type: 'Private',
  },
  {
    id: 'manipal',
    name: 'Manipal Institute of Technology',
    location: 'Manipal, Karnataka',
    state: 'Karnataka',
    latitude: 13.3475,
    longitude: 74.7927,
    type: 'Private',
  },
  {
    id: 'srm-chennai',
    name: 'SRM Institute of Science and Technology',
    location: 'Kattankulathur, Chennai',
    state: 'Tamil Nadu',
    latitude: 12.8230,
    longitude: 80.0444,
    type: 'Private',
  },
  {
    id: 'anna-university',
    name: 'Anna University',
    location: 'Guindy, Chennai',
    state: 'Tamil Nadu',
    latitude: 13.0117,
    longitude: 80.2336,
    type: 'University',
  },
  {
    id: 'jadavpur',
    name: 'Jadavpur University',
    location: 'Kolkata, West Bengal',
    state: 'West Bengal',
    latitude: 22.4986,
    longitude: 88.3717,
    type: 'University',
  },
  {
    id: 'bhu',
    name: 'Banaras Hindu University',
    location: 'Varanasi, Uttar Pradesh',
    state: 'Uttar Pradesh',
    latitude: 25.2677,
    longitude: 82.9913,
    type: 'University',
  },
  {
    id: 'amity',
    name: 'Amity University Noida',
    location: 'Noida, Uttar Pradesh',
    state: 'Uttar Pradesh',
    latitude: 28.5506,
    longitude: 77.3988,
    type: 'Private',
  },
  {
    id: 'dtu',
    name: 'Delhi Technological University',
    location: 'Shahbad Daulatpur, Delhi',
    state: 'Delhi',
    latitude: 28.7500,
    longitude: 77.1167,
    type: 'University',
  },
  {
    id: 'pes-bangalore',
    name: 'PES University',
    location: 'Electronic City, Bangalore',
    state: 'Karnataka',
    latitude: 12.9347,
    longitude: 77.5344,
    type: 'Private',
  },
  {
    id: 'rv-bangalore',
    name: 'RV College of Engineering',
    location: 'Mysore Road, Bangalore',
    state: 'Karnataka',
    latitude: 12.9237,
    longitude: 77.4987,
    type: 'Private',
  },
  {
    id: 'coep-pune',
    name: 'College of Engineering Pune',
    location: 'Shivajinagar, Pune',
    state: 'Maharashtra',
    latitude: 18.5292,
    longitude: 73.8469,
    type: 'University',
  },
];

export const getCampusByState = (state: string): Campus[] => {
  return INDIAN_CAMPUSES.filter(campus => campus.state === state);
};

export const getCampusByType = (type: Campus['type']): Campus[] => {
  return INDIAN_CAMPUSES.filter(campus => campus.type === type);
};

export const searchCampus = (query: string): Campus[] => {
  const lowerQuery = query.toLowerCase();
  return INDIAN_CAMPUSES.filter(campus =>
    campus.name.toLowerCase().includes(lowerQuery) ||
    campus.location.toLowerCase().includes(lowerQuery) ||
    campus.state.toLowerCase().includes(lowerQuery)
  );
};

export const INDIAN_STATES = [
  'All States',
  'Andhra Pradesh',
  'Assam',
  'Delhi',
  'Gujarat',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

