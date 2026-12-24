export const DISTRICTS_BY_STATE = {
  "Uttar Pradesh": ["Lucknow", "Varanasi", "Prayagraj", "Kanpur Nagar", "Agra", "Noida (Gautam Buddha Nagar)"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane"],
  "Delhi": ["Central Delhi", "New Delhi", "South Delhi", "North Delhi", "West Delhi"],
  "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
  "Karnataka": ["Bengaluru Urban", "Mysuru", "Mangaluru", "Hubballi-Dharwad"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
  "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "Siliguri"]
};

export const STATE_PORTALS = {
  "Uttar Pradesh": { name: "UP e-District Portal", url: "https://edistrict.up.gov.in/" },
  "Maharashtra": { name: "Aaple Sarkar (Maharashtra)", url: "https://aaplesarkar.mahaonline.gov.in/" },
  "Delhi": { name: "e-District Delhi", url: "https://edistrict.delhigovt.nic.in/" },
  "Bihar": { name: "RTPS Bihar (ServicePlus)", url: "https://serviceonline.bihar.gov.in/" },
  "Rajasthan": { name: "Rajasthan SSO / e-Mitra", url: "https://sso.rajasthan.gov.in/" },
  "Madhya Pradesh": { name: "MP e-District", url: "https://mpedistrict.gov.in/" },
  "Karnataka": { name: "Seva Sindhu Karnataka", url: "https://sevasindhu.karnataka.gov.in/" },
  "Gujarat": { name: "Digital Gujarat", url: "https://www.digitalgujarat.gov.in/" },
  "Tamil Nadu": { name: "TN e-Sevai", url: "https://www.tnesevai.tn.gov.in/" },
  "West Bengal": { name: "Banglar Bhumi / e-District WB", url: "https://edistrict.wb.gov.in/" }
};

export const CATEGORIES = {
  janseva: {
    name: "Jan Seva & Government Certificates",
    desc: "Caste, income, domicile, birth, and EWS certificates issued via state revenue portals.",
    tileClass: "tile-orange",
    services: ["caste-certificate", "income-certificate", "domicile-certificate", "birth-certificate", "ews-certificate"]
  },
  banking: {
    name: "Banking & Finance",
    desc: "PAN linking, Jan Dhan accounts, Mudra loans, and PMJJBY insurance services.",
    tileClass: "tile-white",
    services: ["pan-card", "jan-dhan-account", "mudra-loan-guide"]
  },
  railway: {
    name: "Railway Services",
    desc: "IRCTC ticket booking, PNR tracking, and railway concession passes.",
    tileClass: "tile-yellow",
    services: ["railway-ticket", "pnr-status-refund", "railway-concession"]
  },
  education: {
    name: "Education & Scholarships",
    desc: "National and state scholarships, OTR registration, and academic verification.",
    tileClass: "tile-white",
    services: ["scholarship", "digilocker-marksheet", "apaar-abc-id"]
  },
  health: {
    name: "Health & Medical Services",
    desc: "Ayushman Bharat PM-JAY health cards, ABHA Health ID, and birth registration.",
    tileClass: "tile-white",
    services: ["ayushman-card", "abha-health-id", "birth-certificate"]
  },
  identity: {
    name: "Identity & Personal Documents",
    desc: "Aadhaar updates, PAN card, Voter ID, and Passport Seva applications.",
    tileClass: "tile-white",
    services: ["aadhaar-update", "pan-card", "voter-id", "passport-seva"]
  },
  employment: {
    name: "Employment & Government Jobs",
    desc: "National Career Service registration, Skill India, and domicile verification for jobs.",
    tileClass: "tile-white",
    services: ["ncs-registration", "skill-india-pmkvy", "domicile-certificate"]
  },
  other: {
    name: "Other Public Services",
    desc: "Ration card services, electricity connections, and municipal grievance portals.",
    tileClass: "tile-white",
    services: ["ration-card", "electricity-connection", "cpgrams-grievance"]
  }
};

export const SERVICES = {
  "caste-certificate": {
    title: "Caste Certificate",
    categoryKey: "janseva",
    category: "Jan Seva & Government Certificates",
    timeline: "7–15 Days",
    popular: true,
    isStatePortal: true,
    subtitle: "Understand the application process, required documents, fees and estimated processing time.",
    overview: "A Caste Certificate is an official document issued by the state revenue department certifying that a citizen belongs to a recognized Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC). It is required for educational admissions, scholarships, and government schemes.",
    eligibility: "Who can apply: Permanent residents of the respective state belonging to a notified category. State and district applicability varies by local e-District rules.",
    docs: [
      "Passport-size photograph",
      "Aadhaar Card or valid Government Identity Proof",
      "Address / Residence Proof (Ration Card, Electricity Bill, or Voter ID)",
      "Signed Self-Declaration form (Swaghosna Patra)",
      "Father's or family caste / revenue record (as required by state)"
    ],
    fees: [
      ["Official Government Portal Fee", "Verify on state portal (typically nominal)"],
      ["CSC / Jan Seva Kendra Charge", "Verify state-approved CSC rate"],
      ["Total Estimated Cost", "Check state e-District fee schedule"]
    ],
    time: "Estimated 7–15 working days (depends on Tehsil / SDM verification)",
    steps: [
      "Visit your state's official e-District portal or nearest Jan Seva Kendra / CSC.",
      "Register or log in as a Citizen user.",
      "Select 'Caste Certificate' and fill in personal, address, and category details.",
      "Upload clear scanned copies of required documents and self-declaration.",
      "Pay the applicable government fee and save the Application Reference Number to track status."
    ],
    portalName: "National Government Services Portal",
    portalUrl: "https://services.india.gov.in/",
    notes: "State-specific rules apply. Always collect an official fee receipt and verify details on your state e-District portal."
  },
  "income-certificate": {
    title: "Income Certificate",
    categoryKey: "janseva",
    category: "Jan Seva & Government Certificates",
    timeline: "7–15 Days",
    popular: true,
    isStatePortal: true,
    subtitle: "Verify annual family income for scholarships, welfare schemes, and fee concessions.",
    overview: "An Income Certificate certifies the annual income of an individual or family from all sources, issued by the Tehsildar or designated revenue authority.",
    eligibility: "Who can apply: Any resident citizen needing official income proof for scholarships, EWS, or welfare benefits.",
    docs: [
      "Passport-size photograph",
      "Aadhaar Card / Identity Proof",
      "Self-declaration of annual family income",
      "Salary slip or Gram Pradhan / Ward member verification (if applicable)"
    ],
    fees: [
      ["Official Government Fee", "Verify on state portal"],
      ["CSC / Jan Seva Kendra Charge", "Verify state-approved CSC rate"],
      ["Total Estimated Cost", "Check official e-District schedule"]
    ],
    time: "Estimated 7–15 working days",
    steps: [
      "Open your state e-District portal or visit a Jan Seva Kendra.",
      "Choose 'Income Certificate' and enter family member and income details.",
      "Upload identity, address proof, and signed self-declaration.",
      "Submit the form and track approval using your application number."
    ],
    portalName: "National Government Services Portal",
    portalUrl: "https://services.india.gov.in/",
    notes: "Income certificate validity differs by state (commonly 1 to 3 years). Verify validity rules on your state portal."
  },
  "domicile-certificate": {
    title: "Domicile Certificate",
    categoryKey: "janseva",
    category: "Jan Seva & Government Certificates",
    timeline: "7–15 Days",
    popular: true,
    isStatePortal: true,
    subtitle: "Prove permanent residence in a state for education, quotas, and state jobs.",
    overview: "A Domicile (Residence) Certificate verifies that a citizen is a bonafide resident of a particular state for the required number of years.",
    eligibility: "Who can apply: Citizens residing continuously in the state as per state residency rules.",
    docs: [
      "Passport-size photograph",
      "Aadhaar Card / Voter ID",
      "Proof of continuous residence (Electricity bill, Ration card, School TC)",
      "Signed Self-Declaration form"
    ],
    fees: [
      ["Official Government Fee", "Verify on state portal"],
      ["CSC / Jan Seva Kendra Charge", "Verify state-approved CSC rate"],
      ["Total Estimated Cost", "Check state e-District fee schedule"]
    ],
    time: "Estimated 7–15 working days",
    steps: [
      "Visit your state e-District portal.",
      "Select 'Domicile / Residence Certificate'.",
      "Upload residence proof and identity documents.",
      "Submit and download the digitally signed certificate once approved."
    ],
    portalName: "National Government Services Portal",
    portalUrl: "https://services.india.gov.in/",
    notes: "Continuous residency duration requirements vary from state to state."
  },
  "pan-card": {
    title: "PAN Card",
    categoryKey: "identity",
    category: "Identity & Personal Documents",
    timeline: "7–15 Days",
    popular: true,
    isStatePortal: false,
    subtitle: "Apply for a new Permanent Account Number (PAN) or request corrections.",
    overview: "A PAN Card is a 10-character alphanumeric identifier issued by the Income Tax Department, essential for banking, tax filing, and financial transactions.",
    eligibility: "Who can apply: Indian citizens, NRIs, and entities eligible under Income Tax rules.",
    docs: [
      "Proof of Identity (Aadhaar Card / Voter ID / Passport)",
      "Proof of Address",
      "Proof of Date of Birth",
      "Two recent passport-size photographs (for physical submission)"
    ],
    fees: [
      ["Official PAN Processing Fee", "Verify current Protean (NSDL) / UTIITSL fee"],
      ["CSC Service Charge (if offline)", "Verify authorized facilitation fee"],
      ["Instant e-PAN via Aadhaar", "Check Income Tax e-Filing portal"]
    ],
    time: "Estimated 7–15 working days for physical card; e-PAN is faster",
    steps: [
      "Visit the official Income Tax e-Filing, Protean (NSDL), or UTIITSL PAN portal.",
      "Select Form 49A (for Indian citizens) or Instant e-PAN and enter personal details.",
      "Complete Aadhaar e-KYC or upload scanned supporting documents.",
      "Pay the official fee online and save the 15-digit acknowledgement number."
    ],
    portalName: "Income Tax e-Filing Portal",
    portalUrl: "https://www.incometax.gov.in/",
    notes: "Linking PAN with Aadhaar is mandatory for most taxpayers as per current rules."
  },
  "birth-certificate": {
    title: "Birth Certificate",
    categoryKey: "janseva",
    category: "Jan Seva & Government Certificates",
    timeline: "7–21 Days",
    popular: true,
    isStatePortal: false,
    subtitle: "Register a birth or obtain an official birth certificate.",
    overview: "A Birth Certificate is the primary legal record of a child's birth, required for school admissions, passports, and identity documents.",
    eligibility: "Who can apply: Parents or legal guardians through the local Municipal Corporation or Gram Panchayat.",
    docs: [
      "Hospital Discharge Slip / Birth Report",
      "Parents' Aadhaar Cards / Identity Proof",
      "Address Proof of parents"
    ],
    fees: [
      ["Registration within 21 days", "Verify local municipal fee (often free/nominal)"],
      ["Delayed Registration Fee", "As per local registrar / SDM order"]
    ],
    time: "Estimated 7–21 working days",
    steps: [
      "Visit the official Civil Registration System (CRS) or your municipal portal.",
      "Enter birth details, hospital information, and parents' details.",
      "Upload the hospital birth report and parents' ID proofs.",
      "Download the verified certificate once approved by the registrar."
    ],
    portalName: "Civil Registration System (CRS)",
    portalUrl: "https://dc.crsorgi.gov.in/",
    notes: "Registering within 21 days of birth avoids late-registration affidavits."
  },
  "ews-certificate": {
    title: "EWS Certificate",
    categoryKey: "janseva",
    category: "Jan Seva & Government Certificates",
    timeline: "10–15 Days",
    popular: false,
    isStatePortal: true,
    subtitle: "Income and Asset Certificate for Economically Weaker Section reservation.",
    overview: "An EWS Certificate confirms eligibility under the 10% Economically Weaker Section quota for education and central/state government employment.",
    eligibility: "General category citizens meeting family annual income and asset thresholds notified by the government.",
    docs: [
      "Passport-size photograph",
      "Aadhaar Card & PAN Card",
      "Income Certificate / Salary proofs",
      "Property / Land holding self-declaration"
    ],
    fees: [
      ["Official Government Fee", "Verify on state portal"],
      ["CSC Service Charge", "Verify approved CSC rate"]
    ],
    time: "Estimated 10–15 working days",
    steps: [
      "Apply via your state e-District portal or Tehsil office.",
      "Attach income and asset declaration documents.",
      "Complete Tehsildar verification and download the signed certificate."
    ],
    portalName: "National Government Services Portal",
    portalUrl: "https://services.india.gov.in/",
    notes: "EWS certificates are typically valid for one financial year."
  },
  "railway-ticket": {
    title: "Railway Ticket & Passenger Services",
    categoryKey: "railway",
    category: "Railway Services",
    timeline: "Instant Online",
    popular: true,
    isStatePortal: false,
    subtitle: "Book train tickets, check PNR status, cancellations, and refund rules.",
    overview: "Access Indian Railways passenger services including online ticket reservation, PNR status tracking, and cancellation refund rules.",
    eligibility: "Who can apply: Any passenger with a valid IRCTC account and government photo ID.",
    docs: [
      "Valid Government Photo ID during travel (Aadhaar / Voter ID / Passport / Driving Licence)"
    ],
    fees: [
      ["Ticket Fare", "As per official IRCTC tariff"],
      ["Convenience Fee", "Verify on IRCTC checkout"]
    ],
    time: "Instant online confirmation (subject to seat availability)",
    steps: [
      "Visit the official IRCTC website or IRCTC Rail Connect app.",
      "Log in, enter source, destination, and journey date.",
      "Select train and class, enter passenger details, and complete payment.",
      "Download your e-Ticket / SMS confirmation."
    ],
    portalName: "IRCTC Official Portal",
    portalUrl: "https://www.irctc.co.in/",
    notes: "Check official cancellation and refund rules before cancelling confirmed tickets."
  },
  "pnr-status-refund": {
    title: "PNR Status & TDR Refund",
    categoryKey: "railway",
    category: "Railway Services",
    timeline: "Instant Check",
    popular: false,
    isStatePortal: false,
    subtitle: "Check live PNR confirmation status or file Ticket Deposit Receipt (TDR) for refunds.",
    overview: "Track waitlisted ticket status using your 10-digit PNR number and file TDR claims if a train is delayed, cancelled, or AC fails.",
    eligibility: "Passengers holding a valid booked Indian Railways ticket.",
    docs: ["10-digit PNR Number", "IRCTC Login / Transaction details (for TDR)"],
    fees: [["PNR Inquiry", "Free on official Indian Railways portal"]],
    time: "Instant PNR lookup; TDR refunds vary by Zonal Railway review",
    steps: [
      "Visit indianrail.gov.in or IRCTC My Bookings.",
      "Enter your 10-digit PNR number to view live chart/berth status.",
      "For eligible cancellations, file TDR online before chart/departure deadline."
    ],
    portalName: "Indian Railways PNR Portal",
    portalUrl: "https://www.indianrail.gov.in/",
    notes: "File TDR within the prescribed time limit after train departure."
  },
  "railway-concession": {
    title: "Railway Concession & Divyangjan Card",
    categoryKey: "railway",
    category: "Railway Services",
    timeline: "7–21 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Apply for eligible railway travel concession IDs via Divyangjan / student portals.",
    overview: "Provides guidance on applying for Indian Railways Divyangjan photo identity cards and eligible concession categories.",
    eligibility: "Eligible categories as per current Indian Railways passenger concession guidelines.",
    docs: ["UDID Card / Medical Certificate", "Aadhaar Card", "Passport-size photograph"],
    fees: [["Official Application Fee", "Verify on Indian Railways Divyangjan portal"]],
    time: "Estimated 7–21 working days",
    steps: [
      "Visit the official Indian Railways Divyangjan Card portal.",
      "Register with mobile number and upload UDID/concession certificate.",
      "Submit to the concerned Railway Division for approval."
    ],
    portalName: "Indian Railways Divyangjan Portal",
    portalUrl: "https://divyangjanid.indianrail.gov.in/",
    notes: "Carry the original concession ID during train travel."
  },
  "aadhaar-update": {
    title: "Aadhaar Address & Document Update",
    categoryKey: "identity",
    category: "Identity & Personal Documents",
    timeline: "5–15 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Update address online or upload PoI/PoA documents via myAadhaar portal.",
    overview: "UIDAI allows citizens to update their address online and upload Proof of Identity / Proof of Address documents through the myAadhaar portal.",
    eligibility: "Residents with an active Aadhaar linked to a mobile number for OTP login.",
    docs: [
      "Valid Proof of Address (Electricity bill, Bank statement, Ration card, Passport)",
      "Mobile number linked with Aadhaar for OTP"
    ],
    fees: [["Official UIDAI Online Fee", "Verify current fee on myAadhaar portal"]],
    time: "Estimated 5–15 days after verification",
    steps: [
      "Visit myaadhaar.uidai.gov.in and log in using Aadhaar number and OTP.",
      "Choose 'Address Update' or 'Document Update'.",
      "Upload clear scanned documents and pay the official UIDAI fee.",
      "Track status with your Service Request Number (SRN)."
    ],
    portalName: "UIDAI myAadhaar Portal",
    portalUrl: "https://myaadhaar.uidai.gov.in/",
    notes: "Biometric, name, or date-of-birth changes require visiting an Aadhaar Seva Kendra."
  },
  "voter-id": {
    title: "Voter ID (Form 6 / Correction)",
    categoryKey: "identity",
    category: "Identity & Personal Documents",
    timeline: "15–30 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Enroll as a new voter (Form 6) or update EPIC details on Voters' Service Portal.",
    overview: "The Election Commission of India's Voters' Service Portal allows citizens aged 18+ to register for a Voter ID (EPIC) or request corrections.",
    eligibility: "Indian citizens aged 18 years or older residing in the constituency.",
    docs: [
      "Passport-size photograph",
      "Age Proof (Birth certificate, Class 10 marksheet, Aadhaar, PAN)",
      "Address Proof (Electricity/Water bill, Bank passbook, Aadhaar)"
    ],
    fees: [["Official ECI Portal Fee", "Free"]],
    time: "Estimated 15–30 days following BLO field verification",
    steps: [
      "Open voters.eci.gov.in and create an account.",
      "Select Form 6 (new voter) or Form 8 (correction/shifting).",
      "Upload photograph, age proof, and address proof.",
      "Track your application using the Reference ID."
    ],
    portalName: "ECI Voters' Service Portal",
    portalUrl: "https://voters.eci.gov.in/",
    notes: "Downloading e-EPIC is free once your application is approved."
  },
  "passport-seva": {
    title: "Passport Seva Application",
    categoryKey: "identity",
    category: "Identity & Personal Documents",
    timeline: "15–30 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Apply for a fresh passport or renewal through official Passport Seva.",
    overview: "Apply online for an Indian Passport (Fresh or Re-issue) and schedule an appointment at your nearest Passport Seva Kendra (PSK / POPSK).",
    eligibility: "Indian citizens applying for Fresh or Re-issue Passport (Normal or Tatkaal).",
    docs: [
      "Proof of Present Address",
      "Proof of Date of Birth",
      "Aadhaar / PAN / Voter ID (for identity & ECNR eligibility)"
    ],
    fees: [["Official Passport Fee", "Verify current Normal / Tatkaal fee on Passport Seva"]],
    time: "Estimated 15–30 days for Normal mode (subject to Police Verification)",
    steps: [
      "Register and log in at passportindia.gov.in.",
      "Fill out the Fresh / Re-issue Passport application form.",
      "Pay the official fee and book a PSK / POPSK appointment slot.",
      "Visit the PSK on the scheduled date with original documents."
    ],
    portalName: "Passport Seva Official Portal",
    portalUrl: "https://www.passportindia.gov.in/",
    notes: "Avoid third-party agents claiming guaranteed appointments; book directly on passportindia.gov.in."
  },
  "jan-dhan-account": {
    title: "PM Jan Dhan Yojana (BSBDA)",
    categoryKey: "banking",
    category: "Banking & Finance",
    timeline: "1–3 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Open a zero-balance basic savings bank account with RuPay debit card.",
    overview: "Pradhan Mantri Jan-Dhan Yojana (PMJDY) provides universal banking access with zero minimum balance requirement and DBT readiness.",
    eligibility: "Any Indian citizen above 10 years without a basic savings account.",
    docs: ["Aadhaar Card (or officially valid KYC document)", "Two passport-size photographs"],
    fees: [["Account Opening & Maintenance", "Zero minimum balance"]],
    time: "1–3 working days at bank branch or Bank Mitra",
    steps: [
      "Visit your nearest nationalized bank branch or Bank Mitra (BC).",
      "Submit the PMJDY Account Opening Form with Aadhaar KYC.",
      "Collect your passbook and RuPay debit card details."
    ],
    portalName: "PMJDY Official Portal",
    portalUrl: "https://pmjdy.gov.in/",
    notes: "Ensure Aadhaar seeding is enabled to receive government DBT benefits."
  },
  "mudra-loan-guide": {
    title: "PM Mudra Yojana (JanSamarth)",
    categoryKey: "banking",
    category: "Banking & Finance",
    timeline: "7–21 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Check eligibility and apply for micro-business credit via JanSamarth portal.",
    overview: "Pradhan Mantri MUDRA Yojana supports small non-farm micro-enterprises under Shishu, Kishore, and Tarun loan categories via participating banks.",
    eligibility: "Small business owners, artisans, shopkeepers, and micro-entrepreneurs.",
    docs: ["Aadhaar & PAN Card", "Business address & activity proof", "Bank statement / quotation"],
    fees: [["JanSamarth Portal Registration", "Free (bank interest & terms apply)"]],
    time: "Depends on bank appraisal (typically 7–21 days)",
    steps: [
      "Visit jansamarth.in and check Business Activity Loan eligibility.",
      "Upload KYC and business details to view lender offers.",
      "Select a participating bank and complete branch verification."
    ],
    portalName: "JanSamarth National Portal",
    portalUrl: "https://www.jansamarth.in/",
    notes: "Never pay upfront commission to middlemen for Mudra loan sanction."
  },
  "scholarship": {
    title: "National Scholarship Portal (NSP)",
    categoryKey: "education",
    category: "Education & Scholarships",
    timeline: "Academic Cycle",
    popular: false,
    isStatePortal: false,
    subtitle: "Discover central and state scholarships for school and college students.",
    overview: "Government scholarships provide financial assistance to eligible students across pre-matric, post-matric, and merit-cum-means schemes.",
    eligibility: "Students meeting academic, family income, and category criteria defined by the respective scheme.",
    docs: [
      "Previous year marksheet",
      "Income Certificate",
      "Caste Certificate (if applicable)",
      "Aadhaar Card & Aadhaar-seeded Bank Account",
      "Bonafide Student Certificate"
    ],
    fees: [["Official Application Fee", "Free on NSP"]],
    time: "Disbursal follows academic year verification schedule",
    steps: [
      "Visit scholarships.gov.in and complete One-Time Registration (OTR).",
      "Log in with OTR ID and select the eligible scholarship scheme.",
      "Fill academic details, upload documents, and submit.",
      "Get the form verified by your school or college nodal officer."
    ],
    portalName: "National Scholarship Portal",
    portalUrl: "https://scholarships.gov.in/",
    notes: "Ensure your bank account is Aadhaar-seeded (NPCI mapped) for DBT."
  },
  "digilocker-marksheet": {
    title: "DigiLocker Verified Documents",
    categoryKey: "education",
    category: "Education & Scholarships",
    timeline: "Instant",
    popular: false,
    isStatePortal: false,
    subtitle: "Fetch digital CBSE/state marksheets, driving licence, and certificates legally.",
    overview: "DigiLocker provides citizens access to authentic digital documents issued directly by boards, universities, and transport authorities.",
    eligibility: "Citizens with a valid Aadhaar or mobile number.",
    docs: ["Mobile number or Aadhaar", "Roll number / Year (for academic marksheets)"],
    fees: [["DigiLocker Account & Fetch", "Free"]],
    time: "Instant digital issuance",
    steps: [
      "Visit digilocker.gov.in and sign in with mobile/Aadhaar.",
      "Search for your Education Board or Issuing Department.",
      "Enter Roll Number / Registration details to pull your verified document."
    ],
    portalName: "DigiLocker Official Portal",
    portalUrl: "https://www.digilocker.gov.in/",
    notes: "Documents fetched via DigiLocker are legally valid under IT Act rules."
  },
  "apaar-abc-id": {
    title: "APAAR / Academic Bank of Credits ID",
    categoryKey: "education",
    category: "Education & Scholarships",
    timeline: "Instant",
    popular: false,
    isStatePortal: false,
    subtitle: "Create your 12-digit APAAR / ABC Student ID for higher education credits.",
    overview: "APAAR ID (Academic Bank of Credits) stores verified academic credits across colleges and universities in India.",
    eligibility: "School and college students enrolled in recognized Indian institutions.",
    docs: ["Aadhaar Card", "DigiLocker account", "Institution / University name"],
    fees: [["Official Generation Fee", "Free"]],
    time: "Instant via DigiLocker / ABC portal",
    steps: [
      "Log in to DigiLocker or abc.gov.in.",
      "Search for 'APAAR / ABC ID Card' and select your institution.",
      "Provide consent to generate your 12-digit APAAR ID."
    ],
    portalName: "Academic Bank of Credits",
    portalUrl: "https://www.abc.gov.in/",
    notes: "Verify your Aadhaar name and date of birth match your college records."
  },
  "ayushman-card": {
    title: "Ayushman Bharat (PM-JAY) Card",
    categoryKey: "health",
    category: "Health & Medical Services",
    timeline: "1–5 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Check PM-JAY eligibility and complete e-KYC to download your Ayushman health card.",
    overview: "Ayushman Bharat PM-JAY provides cashless secondary and tertiary hospitalization coverage to eligible beneficiary families at empanelled hospitals.",
    eligibility: "Families listed in eligible SECC / state beneficiary databases and senior citizens aged 70+ under Vaya Vandana rules.",
    docs: ["Aadhaar Card", "Ration Card / Family ID (for eligibility lookup)"],
    fees: [["Official Beneficiary Portal", "Free"]],
    time: "Instant to 5 days depending on e-KYC approval",
    steps: [
      "Visit beneficiary.nha.gov.in and log in with your mobile number.",
      "Search by State, District, Aadhaar, or Family ID.",
      "Complete Aadhaar OTP / face e-KYC and download your Ayushman Card."
    ],
    portalName: "NHA Beneficiary Portal",
    portalUrl: "https://beneficiary.nha.gov.in/",
    notes: "Verify eligibility directly on beneficiary.nha.gov.in before visiting a hospital."
  },
  "abha-health-id": {
    title: "ABHA Health ID Card",
    categoryKey: "health",
    category: "Health & Medical Services",
    timeline: "Instant",
    popular: false,
    isStatePortal: false,
    subtitle: "Create your 14-digit Ayushman Bharat Health Account to link medical records.",
    overview: "ABHA (Ayushman Bharat Health Account) is a digital health ID enabling citizens to store and share prescriptions, lab reports, and records securely.",
    eligibility: "Any Indian resident with Aadhaar or Driving Licence.",
    docs: ["Aadhaar Card (with OTP-linked mobile) or Driving Licence"],
    fees: [["Official ABHA Creation", "Free"]],
    time: "Instant online generation",
    steps: [
      "Visit abha.abdm.gov.in and click 'Create ABHA Number'.",
      "Verify via Aadhaar OTP or Driving Licence.",
      "Choose your PHR address and download your ABHA Card."
    ],
    portalName: "ABDM Official Portal",
    portalUrl: "https://abha.abdm.gov.in/",
    notes: "Sharing medical records through ABHA always requires your explicit consent."
  },
  "ncs-registration": {
    title: "National Career Service (NCS) Job Portal",
    categoryKey: "employment",
    category: "Employment & Government Jobs",
    timeline: "Instant",
    popular: false,
    isStatePortal: false,
    subtitle: "Register as a jobseeker for government employment exchanges and skill matching.",
    overview: "The Ministry of Labour & Employment's NCS portal connects jobseekers with verified employers, career counseling, and employment exchange registration.",
    eligibility: "Jobseekers, students, and skilled workers in India.",
    docs: ["Aadhaar / PAN / UAN", "Educational qualification & skill details"],
    fees: [["Registration & Job Search", "Free"]],
    time: "Instant online registration",
    steps: [
      "Visit ncs.gov.in and click 'Register as Jobseeker'.",
      "Verify Aadhaar/PAN and enter education and preferred job sectors.",
      "Download your NCS Registration Card."
    ],
    portalName: "National Career Service Portal",
    portalUrl: "https://www.ncs.gov.in/",
    notes: "NCS never charges jobseekers for registration or interview referrals."
  },
  "skill-india-pmkvy": {
    title: "Skill India Digital (PMKVY)",
    categoryKey: "employment",
    category: "Employment & Government Jobs",
    timeline: "Course Dependent",
    popular: false,
    isStatePortal: false,
    subtitle: "Enroll in government-certified vocational training and skill courses.",
    overview: "Skill India Digital Hub provides free and subsidized industry-aligned training programs and certified job-readiness courses.",
    eligibility: "Indian youth seeking certified vocational skills.",
    docs: ["Aadhaar Card", "Bank account details", "Educational qualification certificate"],
    fees: [["PMKVY Certified Courses", "Free for eligible candidates"]],
    time: "Instant enrollment; training spans 1–3 months",
    steps: [
      "Open skillindiadigital.gov.in and register with mobile OTP.",
      "Complete Aadhaar e-KYC and browse nearby training centres.",
      "Enroll in a course and receive certification upon assessment."
    ],
    portalName: "Skill India Digital Hub",
    portalUrl: "https://www.skillindiadigital.gov.in/",
    notes: "Verify that the training centre is accredited on the Skill India portal."
  },
  "ration-card": {
    title: "Ration Card Services (NFSA)",
    categoryKey: "other",
    category: "Other Public Services",
    timeline: "15–30 Days",
    popular: false,
    isStatePortal: true,
    subtitle: "Apply for a new Ration Card, add family members, or check One Nation One Ration status.",
    overview: "Check state food & civil supplies portal procedures for new ration card issuance, member addition, and e-KYC verification.",
    eligibility: "Eligible resident households as per state NFSA criteria.",
    docs: [
      "Aadhaar Cards of all family members",
      "Passport-size photo of head of family",
      "Address & Bank Passbook proof"
    ],
    fees: [["Official Portal Fee", "Verify on state Food & Civil Supplies portal"]],
    time: "Estimated 15–30 working days",
    steps: [
      "Visit nfsa.gov.in or your state Food & Civil Supplies / e-District portal.",
      "Choose 'Apply for Ration Card' or member modification.",
      "Submit family Aadhaar details and residence proof."
    ],
    portalName: "NFSA Official Portal",
    portalUrl: "https://nfsa.gov.in/",
    notes: "Ensure Aadhaar e-KYC is completed for all listed family members."
  },
  "electricity-connection": {
    title: "New Electricity Connection",
    categoryKey: "other",
    category: "Other Public Services",
    timeline: "7–15 Days",
    popular: false,
    isStatePortal: true,
    subtitle: "Apply online for domestic electricity meter connection via state DISCOM portals.",
    overview: "Citizens can apply online for a new domestic or commercial electricity connection through their state electricity board (DISCOM) portal.",
    eligibility: "Property owners or authorized tenants with valid occupancy proof.",
    docs: [
      "Identity Proof (Aadhaar / PAN)",
      "Ownership Proof or Rent Agreement with NOC",
      "Passport-size photograph"
    ],
    fees: [["Application & Security Deposit", "As per state DISCOM tariff"]],
    time: "Estimated 7–15 working days after site inspection",
    steps: [
      "Locate your state DISCOM portal via services.india.gov.in.",
      "Select 'New Connection / Jhatpat Connection' and fill load details.",
      "Upload ownership/occupancy documents and pay the application fee."
    ],
    portalName: "National Government Services Portal",
    portalUrl: "https://services.india.gov.in/",
    notes: "Pay connection charges only through the official DISCOM payment gateway."
  },
  "cpgrams-grievance": {
    title: "CPGRAMS Public Grievance Portal",
    categoryKey: "other",
    category: "Other Public Services",
    timeline: "21–30 Days",
    popular: false,
    isStatePortal: false,
    subtitle: "Lodge and track complaints regarding central or state government departments.",
    overview: "CPGRAMS (Centralized Public Grievance Redress and Monitoring System) is the official portal to file grievances against government service delays.",
    eligibility: "Any citizen facing unresolved issues with a government ministry or department.",
    docs: ["Supporting PDF (application receipt or notice, optional)", "Mobile/Email for OTP"],
    fees: [["Official Portal Fee", "Free"]],
    time: "Standard redressal target up to 21–30 days",
    steps: [
      "Visit pgportal.gov.in and sign in via mobile/email.",
      "Select the relevant Ministry, Department, or State Government.",
      "Describe the issue clearly with reference numbers and submit."
    ],
    portalName: "CPGRAMS Official Portal",
    portalUrl: "https://pgportal.gov.in/",
    notes: "Keep your grievance registration number to track status or submit reminders."
  }
};
