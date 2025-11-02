export const tabValues = {
  PRODUCT: "product",
  PROJECT: "project",
  SUMMARY: "summary",
  TRANSMIT: "transmit",
};

export const JOB_STATUS = {
  ORDERED: "ordered",
  QUOTE: "quote",
  AVAILABLE: "available",
  INPROGRESS: "inprogress",
};

//project dropdown constant

export const FRIGHT_TYPE = [
  "FFA - Full Freight Allowed",
  "FFA to Coast - Collect Beyond",
  "PPA - Prepay & Add to Invoice",
  "3rd Party Bill to your Account",
];

export const FRIGHT_STANDARD = [
  "Standard",
  "Next Day (Business Day)",
  "2-Day (Business Days)",
  "3-Day (Business Days)",
  "Customer (Pickup)",
  "Saturday(Delivery)",
  "Other - See Shipping Notes",
  "Other - See Notes to Factory",
];

export const CALL_BEFORE_LIST = [
  "24 Hours Prior to Delivery",
  "48 Hours Prior to Delivery",
  "72 Hours Prior to Delivery",
];

export const THIRD_PARTY_CARRIERS = [
  { value: "ABF", label: "ABF Freight" },
  { value: "AMR LADY", label: "American Lady" },
  { value: "ARE", label: "Arrive" },
  { value: "BAX", label: "Bax Global" },
  { value: "BDG", label: "BirdDog" },
  { value: "BROTHERS", label: "Brothers Trucking" },
  { value: "BULLOCKS", label: "Bullocks" },
  { value: "CENTRANS", label: "Central Transport" },
  { value: "CHAMPION", label: "Champion Logistics" },
  { value: "CHR", label: "CH Robinson" },
  { value: "CNWY", label: "Conway" },
  { value: "CONTRACT", label: "Contract Haul" },
  { value: "CTL", label: "CTL Maritime" },
  { value: "CUSTOMER", label: "Customer Pickup" },
  { value: "CYCLONE", label: "Cyclone" },
  { value: "DHL", label: "DHL" },
  { value: "DLT", label: "Daylight Transport" },
  { value: "DPHE", label: "Dependable Highway Express" },
  { value: "FEDEX", label: "Federal Express" },
  { value: "FEDEX FRT", label: "FedEx Freight - Priority" },
  { value: "FRT CONN", label: "Freight Connection" },
  { value: "HAC", label: "Hawaii Air Cargo" },
  { value: "HDS", label: "Hollywood Delivery Service" },
  { value: "INLAND", label: "Inland Freight" },
  { value: "LSR", label: "Landstar Ranger" },
  { value: "ODFL", label: "Old Dominion Freight Line" },
  { value: "PALO DURO", label: "Palo Duro" },
  { value: "PCI", label: "PCI Industries (trucks or staff)" },
  { value: "PERFECT", label: "Perfect Express" },
  { value: "PRONTO", label: "Pronto" },
  { value: "RAY JONES", label: "Ray Jones Trucking" },
  { value: "RDFS", label: "Roadrunner Transportation Services" },
  { value: "RDWY", label: "Yellow Roadway YRC" },
  { value: "RETL", label: "USF Reddaway" },
  { value: "SAIA", label: "Saia" },
  { value: "SEFL", label: "Southeastern Freight Lines" },
  { value: "SPECIAL", label: "Special Carrier" },
  { value: "TBD", label: "Factory Choice" },
  { value: "TRANS", label: "Transgroup Express /PC126" },
  { value: "TX AMCR", label: "American Carriers" },
  { value: "TX UPS", label: "U P S" },
  { value: "TXPRNTOCOU", label: "Pronto Courier" },
  { value: "UPS", label: "United Parcel Service" },
];

//countires

export const COUNTRIES = [
  "CAMBODIA",
  "CANADA",
  "GERMANY",
  "GUAM",
  "MALAYSIA",
  "MEXICO",
  "PANAMA",
  "PERU",
  "PHILIPPINE",
  "PUERTO RICO",
  "TAIWAN",
  "THAILAND",
  "US",
  "USA",
  "VIRGIN ISLANDS",
];

// project information fields type

export const PROJECT_INFO_TYPE = {
  PROJECT: "P",
  CUSTOMER: "C",
  ENGINEER: "E",
  ARCHITECT: "A",
  SHIP_TO: "S",
  ALT_SHIPT_TO: "U",
  FRIGHT_FIELD: "F",
};

export const CUSTOMER_FIELDS = {
  code: "selltoCustomerNo",
  name: "selltoCustomerName",
  address: "selltoAddress",
  address2: "selltoAddress2",
  city: "selltoCity",
  state: "selltoState",
  zipcode: "selltoZipCode",
  country: "selltoCountryCode",
  contacts: "selltoContact",
  phone: "selltoContactPhoneNo",
  email: "selltoContactEmail",
};

export const SHIP_TO_FIELDS = {
  code: "shiptoCode",
  name: "shiptoName",
  address: "shiptoAddress",
  address2: "shiptoAddress2",
  city: "shiptoCity",
  state: "shiptoState",
  zipcode: "shipToZipCode",
  country: "shiptoCountryCode",
  contacts: "shiptoContact",
  phone: "shiptoContactPhoneNo",
  email: "shiptoContactEmail",
  checkbox: "fieldBool02",
};

export const UPS_TO_FIELDS = {
  code: "alternateUpscode",
  name: "alternateUpsname",
  address: "alternateUpsaddress",
  address2: "alternateUpsaddress2",
  city: "alternateUpscity",
  state: "alternateUpsstate",
  zipcode: "alternateUpszipCode",
  country: "alternateUpscountry",
  checkbox: "shipAlternateUps",
};

export const ARCHITECT_FIELDS = {
  code: "architectCode",
  name: "architect",
  address: "architectAddress",
  address2: "architectAddress2",
  city: "architectCity",
  state: "architectState",
  zipcode: "architectZipCode",
  country: "architectCountryCode",
  contacts: "architectContact",
  phone: "architectContactPhoneNo",
  email: "architectContactEmail",
};

export const ENGINEER_FIELDS = {
  code: "engineerCode",
  name: "engineer",
  address: "engineerAddress",
  address2: "engineerAddress2",
  city: "engineerCity",
  state: "engineerState",
  zipcode: "engineerZipCode",
  country: "engineerCountryCode",
  contacts: "engineerContact",
  phone: "engineerContactPhoneNo",
  email: "engineerContactEmail",
};

export const token = "xyx";

export const ATTRIBUTE_TYPE = {
  TEXT_LIST: "Text List",
  FLOAT: "Float",
  HIDDEN_VALUE: "Hidden Value",
  INTEGER_LIST: "Integer List",
  ACTUATOR_LIST: "Actuator List",
  CALCULATED_VALUE: "Calculated Value",
  FLOAT_LIST: "Float List",
  INTEGER: "Integer",
  PAINTLOOKUPLIST: "PaintLookUpList",
  PURCH_PART_LIST: "PurchPartList",
  TEXT: "Text",
  CHECKBOX: "Checkbox",
};
