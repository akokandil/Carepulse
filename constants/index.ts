export const GenderOptions = ["male", "female", "other"];

export const PatientFormDefaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthDate: new Date(Date.now()),
  gender: "male" as Gender,
  address: "",
  occupation: "",
  emergencyContactName: "",
  emergencyContactNumber: "",
  primaryPhysician: "",
  insuranceProvider: "",
  insurancePolicyNumber: "",
  allergies: "",
  currentMedication: "",
  familyMedicalHistory: "",
  pastMedicalHistory: "",
  identificationType: "Birth Certificate",
  identificationNumber: "",
  identificationDocument: [],
  treatmentConsent: false,
  disclosureConsent: false,
  privacyConsent: false,
};

export const IdentificationTypes = [
  "Birth Certificate",
  "Driver's License",
  "Medical Insurance Card/Policy",
  "Military ID Card",
  "National Identity Card",
  "Passport",
  "Resident Alien Card (Green Card)",
  "Social Security Card",
  "State ID Card",
  "Student ID Card",
  "Voter ID Card",
];

export const Doctors = [
  {
    image: "/assets/images/doc1.png",
    name: "John Green",
  },
  {
    image: "/assets/images/doc2.png",
    name: "Leila Cameron",
  },
  {
    image: "/assets/images/doc3.png",
    name: "David Livingston",
  },
  {
    image: "/assets/images/doc1.png",
    name: "Evan Peter",
  },
  {
    image: "/assets/images/doc3.png",
    name: "Jane Powell",
  },
  {
    image: "/assets/images/doc2.png",
    name: "Alex Ramirez",
  },
  {
    image: "/assets/images/doc3.png",
    name: "Jasmine Lee",
  },
  {
    image: "/assets/images/doc2.png",
    name: "Alyana Cruz",
  },
];

export const StatusIcon = {
  scheduled: "/assets/images/schedule.png",
  pending: "/assets/images/pending.png",
  cancelled: "/assets/images/cancelled.png",
};