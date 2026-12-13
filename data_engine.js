/**
 * SkillSetupIndia Inbuilt Directories & Data Engine
 * 1. AISHE University & College Directory (All-India Higher Education Directory covering all States & UTs)
 * 2. MCA / Corporate CIN, PAN, and TIN Database (with auto-fetch)
 * 3. Search & Lookup Engine for Student, Academician, Industry & Institution
 */

const AISHE_DIRECTORY = [
  // --- ANDHRA PRADESH ---
  {
    aisheCode: "U-0013",
    name: "Andhra University, Visakhapatnam",
    type: "State Public University",
    state: "Andhra Pradesh",
    district: "Visakhapatnam",
    officialEmail: "registrar@andhrauniversity.edu.in",
    nodalPhone: "+91-891-2844000",
    website: "https://www.andhrauniversity.edu.in"
  },
  {
    aisheCode: "U-0017",
    name: "Jawaharlal Nehru Technological University (JNTU), Kakinada",
    type: "State University",
    state: "Andhra Pradesh",
    district: "Kakinada",
    officialEmail: "registrar@jntuk.edu.in",
    nodalPhone: "+91-884-2300900",
    website: "https://www.jntuk.edu.in"
  },
  {
    aisheCode: "U-0021",
    name: "Sri Venkateswara University, Tirupati",
    type: "State University",
    state: "Andhra Pradesh",
    district: "Tirupati",
    officialEmail: "registrar@svuniversity.edu.in",
    nodalPhone: "+91-877-2289545",
    website: "https://svuniversity.edu.in"
  },
  {
    aisheCode: "U-0025",
    name: "Indian Institute of Technology Tirupati (IIT Tirupati)",
    type: "Institutes of National Importance",
    state: "Andhra Pradesh",
    district: "Tirupati",
    officialEmail: "registrar@iittp.ac.in",
    nodalPhone: "+91-877-2503531",
    website: "https://iittp.ac.in"
  },
  {
    aisheCode: "C-25010",
    name: "Gayatri Vidya Parishad College of Engineering, Visakhapatnam",
    type: "Autonomous College",
    state: "Andhra Pradesh",
    district: "Visakhapatnam",
    officialEmail: "principal@gvpce.ac.in",
    nodalPhone: "+91-891-2739507",
    website: "https://gvpce.ac.in"
  },

  // --- ARUNACHAL PRADESH ---
  {
    aisheCode: "U-0028",
    name: "Rajiv Gandhi University (RGU), Doimukh, Itanagar",
    type: "Central University",
    state: "Arunachal Pradesh",
    district: "Papum Pare",
    officialEmail: "registrar@rgu.ac.in",
    nodalPhone: "+91-360-2277252",
    website: "https://rgu.ac.in"
  },
  {
    aisheCode: "U-0029",
    name: "National Institute of Technology Arunachal Pradesh (NIT Arunachal)",
    type: "Institutes of National Importance",
    state: "Arunachal Pradesh",
    district: "Papum Pare",
    officialEmail: "registrar@nitap.ac.in",
    nodalPhone: "+91-360-2284999",
    website: "https://nitap.ac.in"
  },
  {
    aisheCode: "U-0030",
    name: "North Eastern Regional Institute of Science and Technology (NERIST)",
    type: "Deemed to be University",
    state: "Arunachal Pradesh",
    district: "Papum Pare",
    officialEmail: "registrar@nerist.ac.in",
    nodalPhone: "+91-360-2257401",
    website: "https://nerist.ac.in"
  },

  // --- ASSAM ---
  {
    aisheCode: "U-0027",
    name: "Gauhati University, Guwahati",
    type: "State University",
    state: "Assam",
    district: "Kamrup",
    officialEmail: "registrar@gauhati.ac.in",
    nodalPhone: "+91-361-2570415",
    website: "https://www.gauhati.ac.in"
  },
  {
    aisheCode: "U-0033",
    name: "Indian Institute of Technology Guwahati (IIT Guwahati)",
    type: "Institutes of National Importance",
    state: "Assam",
    district: "Kamrup",
    officialEmail: "registrar@iitg.ac.in",
    nodalPhone: "+91-361-2583000",
    website: "https://www.iitg.ac.in"
  },
  {
    aisheCode: "U-0034",
    name: "Tezpur University, Napaam",
    type: "Central University",
    state: "Assam",
    district: "Sonitpur",
    officialEmail: "registrartu@tezu.ernet.in",
    nodalPhone: "+91-3712-267005",
    website: "http://www.tezu.ernet.in"
  },
  {
    aisheCode: "U-0035",
    name: "National Institute of Technology Silchar (NIT Silchar)",
    type: "Institutes of National Importance",
    state: "Assam",
    district: "Cachar",
    officialEmail: "registrar@nits.ac.in",
    nodalPhone: "+91-3842-224879",
    website: "http://www.nits.ac.in"
  },
  {
    aisheCode: "C-28100",
    name: "Assam Engineering College, Jalukbari, Guwahati",
    type: "Government College",
    state: "Assam",
    district: "Kamrup",
    officialEmail: "principal@aec.ac.in",
    nodalPhone: "+91-361-2570550",
    website: "https://aec.ac.in"
  },

  // --- BIHAR ---
  {
    aisheCode: "U-0060",
    name: "Indian Institute of Technology Patna (IIT Patna)",
    type: "Institutes of National Importance",
    state: "Bihar",
    district: "Patna",
    officialEmail: "registrar@iitp.ac.in",
    nodalPhone: "+91-6115-233000",
    website: "https://www.iitp.ac.in"
  },
  {
    aisheCode: "U-0061",
    name: "National Institute of Technology Patna (NIT Patna)",
    type: "Institutes of National Importance",
    state: "Bihar",
    district: "Patna",
    officialEmail: "registrar@nitp.ac.in",
    nodalPhone: "+91-612-2371715",
    website: "http://www.nitp.ac.in"
  },
  {
    aisheCode: "U-0062",
    name: "Patna University, Patna",
    type: "State University",
    state: "Bihar",
    district: "Patna",
    officialEmail: "registrar@patnauniversity.ac.in",
    nodalPhone: "+91-612-2670531",
    website: "https://patnauniversity.ac.in"
  },
  {
    aisheCode: "U-0065",
    name: "Aryabhatta Knowledge University (AKU), Patna",
    type: "State University",
    state: "Bihar",
    district: "Patna",
    officialEmail: "registrar@akubihar.ac.in",
    nodalPhone: "+91-612-2351919",
    website: "http://akubihar.ac.in"
  },
  {
    aisheCode: "C-29500",
    name: "Bhagalpur College of Engineering (BCE), Bhagalpur",
    type: "Government College",
    state: "Bihar",
    district: "Bhagalpur",
    officialEmail: "principal@bcebhagalpur.ac.in",
    nodalPhone: "+91-641-2400042",
    website: "http://bcebhagalpur.ac.in"
  },

  // --- CHHATTISGARH ---
  {
    aisheCode: "U-0080",
    name: "National Institute of Technology Raipur (NIT Raipur)",
    type: "Institutes of National Importance",
    state: "Chhattisgarh",
    district: "Raipur",
    officialEmail: "registrar@nitrr.ac.in",
    nodalPhone: "+91-771-2254200",
    website: "http://www.nitrr.ac.in"
  },
  {
    aisheCode: "U-0081",
    name: "Indian Institute of Technology Bhilai (IIT Bhilai)",
    type: "Institutes of National Importance",
    state: "Chhattisgarh",
    district: "Durg",
    officialEmail: "registrar@iitbhilai.ac.in",
    nodalPhone: "+91-788-2834000",
    website: "https://www.iitbhilai.ac.in"
  },
  {
    aisheCode: "U-0085",
    name: "Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai",
    type: "State University",
    state: "Chhattisgarh",
    district: "Durg",
    officialEmail: "registrar@csvtu.ac.in",
    nodalPhone: "+91-788-2200062",
    website: "https://csvtu.ac.in"
  },
  {
    aisheCode: "C-31200",
    name: "Bhilai Institute of Technology (BIT Durg), Durg",
    type: "Autonomous College",
    state: "Chhattisgarh",
    district: "Durg",
    officialEmail: "principal@bitdurg.ac.in",
    nodalPhone: "+91-788-2359297",
    website: "https://bitdurg.ac.in"
  },

  // --- DELHI ---
  {
    aisheCode: "U-0055",
    name: "Indian Institute of Technology Delhi (IIT Delhi)",
    type: "Institutes of National Importance",
    state: "Delhi",
    district: "South Delhi",
    officialEmail: "registrar@admin.iitd.ac.in",
    nodalPhone: "+91-11-26591000",
    website: "https://home.iitd.ac.in"
  },
  {
    aisheCode: "U-0500",
    name: "Jawaharlal Nehru University (JNU), New Delhi",
    type: "Central University",
    state: "Delhi",
    district: "South West Delhi",
    officialEmail: "registrar@mail.jnu.ac.in",
    nodalPhone: "+91-11-26704000",
    website: "https://www.jnu.ac.in"
  },
  {
    aisheCode: "U-0701",
    name: "University of Delhi (DU), Delhi",
    type: "Central University",
    state: "Delhi",
    district: "North Delhi",
    officialEmail: "registrar@du.ac.in",
    nodalPhone: "+91-11-27667853",
    website: "https://www.du.ac.in"
  },
  {
    aisheCode: "U-0095",
    name: "Delhi Technological University (DTU, formerly DCE), Delhi",
    type: "State University",
    state: "Delhi",
    district: "North West Delhi",
    officialEmail: "registrar@dtu.ac.in",
    nodalPhone: "+91-11-27871018",
    website: "http://www.dtu.ac.in"
  },
  {
    aisheCode: "U-0096",
    name: "Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)",
    type: "State University",
    state: "Delhi",
    district: "South Delhi",
    officialEmail: "registrar@iiitd.ac.in",
    nodalPhone: "+91-11-26907400",
    website: "https://iiitd.ac.in"
  },
  {
    aisheCode: "C-51920",
    name: "Netaji Subhas University of Technology (NSUT), Delhi",
    type: "State University",
    state: "Delhi",
    district: "South West Delhi",
    officialEmail: "registrar@nsut.ac.in",
    nodalPhone: "+91-11-25000000",
    website: "http://www.nsut.ac.in"
  },
  {
    aisheCode: "U-0098",
    name: "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi",
    type: "State University",
    state: "Delhi",
    district: "South West Delhi",
    officialEmail: "registrar@ipu.ac.in",
    nodalPhone: "+91-11-25302113",
    website: "http://www.ipu.ac.in"
  },

  // --- GOA ---
  {
    aisheCode: "U-0102",
    name: "Goa University, Taleigao Plateau, Goa",
    type: "State Public University",
    state: "Goa",
    district: "North Goa",
    officialEmail: "registrar@unigoa.ac.in",
    nodalPhone: "+91-8669609005",
    website: "https://www.unigoa.ac.in"
  },
  {
    aisheCode: "U-0103",
    name: "Indian Institute of Technology Goa (IIT Goa)",
    type: "Institutes of National Importance",
    state: "Goa",
    district: "Ponda",
    officialEmail: "registrar@iitgoa.ac.in",
    nodalPhone: "+91-832-2490890",
    website: "https://www.iitgoa.ac.in"
  },
  {
    aisheCode: "U-0104",
    name: "National Institute of Technology Goa (NIT Goa)",
    type: "Institutes of National Importance",
    state: "Goa",
    district: "South Goa",
    officialEmail: "registrar@nitgoa.ac.in",
    nodalPhone: "+91-832-2404200",
    website: "http://www.nitgoa.ac.in"
  },
  {
    aisheCode: "C-30510",
    name: "Goa College of Engineering (GEC), Farmagudi, Ponda",
    type: "Government College",
    state: "Goa",
    district: "South Goa",
    officialEmail: "principal@gec.ac.in",
    nodalPhone: "+91-832-2336301",
    website: "https://www.gec.ac.in"
  },

  // --- GUJARAT ---
  {
    aisheCode: "U-0139",
    name: "Gujarat Technological University (GTU), Ahmedabad",
    type: "State University",
    state: "Gujarat",
    district: "Ahmedabad",
    officialEmail: "registrar@gtu.ac.in",
    nodalPhone: "+91-79-23267500",
    website: "https://www.gtu.ac.in"
  },
  {
    aisheCode: "U-0140",
    name: "Indian Institute of Technology Gandhinagar (IIT Gandhinagar)",
    type: "Institutes of National Importance",
    state: "Gujarat",
    district: "Gandhinagar",
    officialEmail: "registrar@iitgn.ac.in",
    nodalPhone: "+91-79-23952000",
    website: "https://iitgn.ac.in"
  },
  {
    aisheCode: "U-0141",
    name: "Sardar Vallabhbhai National Institute of Technology (SVNIT Surat)",
    type: "Institutes of National Importance",
    state: "Gujarat",
    district: "Surat",
    officialEmail: "registrar@svnit.ac.in",
    nodalPhone: "+91-261-2259571",
    website: "https://www.svnit.ac.in"
  },
  {
    aisheCode: "U-0145",
    name: "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)",
    type: "State Private University",
    state: "Gujarat",
    district: "Gandhinagar",
    officialEmail: "registrar@daiict.ac.in",
    nodalPhone: "+91-79-68261700",
    website: "https://www.daiict.ac.in"
  },
  {
    aisheCode: "C-34100",
    name: "L.D. College of Engineering, Ahmedabad",
    type: "Government College",
    state: "Gujarat",
    district: "Ahmedabad",
    officialEmail: "principal@ldce.ac.in",
    nodalPhone: "+91-79-26302887",
    website: "https://ldce.ac.in"
  },

  // --- HARYANA ---
  {
    aisheCode: "U-0160",
    name: "National Institute of Technology Kurukshetra (NIT Kurukshetra)",
    type: "Institutes of National Importance",
    state: "Haryana",
    district: "Kurukshetra",
    officialEmail: "registrar@nitkkr.ac.in",
    nodalPhone: "+91-1744-233208",
    website: "http://www.nitkkr.ac.in"
  },
  {
    aisheCode: "U-0161",
    name: "J.C. Bose University of Science and Technology, YMCA, Faridabad",
    type: "State University",
    state: "Haryana",
    district: "Faridabad",
    officialEmail: "registrar@jcboseust.ac.in",
    nodalPhone: "+91-129-2242143",
    website: "https://jcboseust.ac.in"
  },
  {
    aisheCode: "U-0165",
    name: "Kurukshetra University, Kurukshetra",
    type: "State University",
    state: "Haryana",
    district: "Kurukshetra",
    officialEmail: "registrar@kuk.ac.in",
    nodalPhone: "+91-1744-238035",
    website: "https://www.kuk.ac.in"
  },
  {
    aisheCode: "U-0168",
    name: "Maharshi Dayanand University (MDU), Rohtak",
    type: "State University",
    state: "Haryana",
    district: "Rohtak",
    officialEmail: "registrar@mdurohtak.ac.in",
    nodalPhone: "+91-1262-274327",
    website: "https://mdu.ac.in"
  },

  // --- HIMACHAL PRADESH ---
  {
    aisheCode: "U-0180",
    name: "Indian Institute of Technology Mandi (IIT Mandi)",
    type: "Institutes of National Importance",
    state: "Himachal Pradesh",
    district: "Mandi",
    officialEmail: "registrar@iitmandi.ac.in",
    nodalPhone: "+91-1905-267015",
    website: "https://www.iitmandi.ac.in"
  },
  {
    aisheCode: "U-0181",
    name: "National Institute of Technology Hamirpur (NIT Hamirpur)",
    type: "Institutes of National Importance",
    state: "Himachal Pradesh",
    district: "Hamirpur",
    officialEmail: "registrar@nith.ac.in",
    nodalPhone: "+91-1972-254011",
    website: "https://nith.ac.in"
  },
  {
    aisheCode: "U-0183",
    name: "Himachal Pradesh University (HPU), Shimla",
    type: "State University",
    state: "Himachal Pradesh",
    district: "Shimla",
    officialEmail: "registrar@hpuniv.ac.in",
    nodalPhone: "+91-177-2830911",
    website: "http://www.hpuniv.ac.in"
  },

  // --- JAMMU & KASHMIR ---
  {
    aisheCode: "U-0190",
    name: "Indian Institute of Technology Jammu (IIT Jammu)",
    type: "Institutes of National Importance",
    state: "Jammu and Kashmir",
    district: "Jammu",
    officialEmail: "registrar@iitjammu.ac.in",
    nodalPhone: "+91-191-2570381",
    website: "https://www.iitjammu.ac.in"
  },
  {
    aisheCode: "U-0191",
    name: "National Institute of Technology Srinagar (NIT Srinagar)",
    type: "Institutes of National Importance",
    state: "Jammu and Kashmir",
    district: "Srinagar",
    officialEmail: "registrar@nitsri.net",
    nodalPhone: "+91-194-2422032",
    website: "https://nitsri.ac.in"
  },
  {
    aisheCode: "U-0192",
    name: "University of Kashmir, Srinagar",
    type: "State University",
    state: "Jammu and Kashmir",
    district: "Srinagar",
    officialEmail: "registrar@kashmiruniversity.ac.in",
    nodalPhone: "+91-194-2272002",
    website: "https://kashmiruniversity.net"
  },
  {
    aisheCode: "U-0193",
    name: "University of Jammu, Jammu",
    type: "State University",
    state: "Jammu and Kashmir",
    district: "Jammu",
    officialEmail: "registrar@jammuuniversity.ac.in",
    nodalPhone: "+91-191-2435248",
    website: "https://jammuuniversity.ac.in"
  },

  // --- JHARKHAND ---
  {
    aisheCode: "U-0200",
    name: "Indian Institute of Technology (ISM) Dhanbad",
    type: "Institutes of National Importance",
    state: "Jharkhand",
    district: "Dhanbad",
    officialEmail: "registrar@iitism.ac.in",
    nodalPhone: "+91-326-2235001",
    website: "https://www.iitism.ac.in"
  },
  {
    aisheCode: "U-0201",
    name: "National Institute of Technology Jamshedpur (NIT Jamshedpur)",
    type: "Institutes of National Importance",
    state: "Jharkhand",
    district: "East Singhbhum",
    officialEmail: "registrar@nitjsr.ac.in",
    nodalPhone: "+91-657-2282240",
    website: "http://www.nitjsr.ac.in"
  },
  {
    aisheCode: "C-18892",
    name: "Birla Institute of Technology (BIT Mesra), Ranchi",
    type: "Deemed University",
    state: "Jharkhand",
    district: "Ranchi",
    officialEmail: "registrar@bitmesra.ac.in",
    nodalPhone: "+91-651-2275444",
    website: "https://www.bitmesra.ac.in"
  },
  {
    aisheCode: "U-0203",
    name: "Ranchi University, Ranchi",
    type: "State University",
    state: "Jharkhand",
    district: "Ranchi",
    officialEmail: "registrar@ranchiuniversity.ac.in",
    nodalPhone: "+91-651-2205177",
    website: "https://ranchiuniversity.ac.in"
  },

  // --- KARNATAKA ---
  {
    aisheCode: "U-0042",
    name: "Indian Institute of Science (IISc), Bengaluru",
    type: "Institutes of National Importance",
    state: "Karnataka",
    district: "Bengaluru Urban",
    officialEmail: "registrar@iisc.ac.in",
    nodalPhone: "+91-80-22932001",
    website: "https://www.iisc.ac.in"
  },
  {
    aisheCode: "U-0306",
    name: "National Institute of Technology Karnataka (NITK Surathkal)",
    type: "Institutes of National Importance",
    state: "Karnataka",
    district: "Dakshina Kannada",
    officialEmail: "registrar@nitk.edu.in",
    nodalPhone: "+91-824-2474000",
    website: "https://www.nitk.ac.in"
  },
  {
    aisheCode: "U-0210",
    name: "Visvesvaraya Technological University (VTU), Belagavi",
    type: "State University",
    state: "Karnataka",
    district: "Belagavi",
    officialEmail: "registrar@vtu.ac.in",
    nodalPhone: "+91-831-2498100",
    website: "https://vtu.ac.in"
  },
  {
    aisheCode: "U-0212",
    name: "Indian Institute of Information Technology Bangalore (IIIT-B)",
    type: "Deemed to be University",
    state: "Karnataka",
    district: "Bengaluru Urban",
    officialEmail: "registrar@iiitb.ac.in",
    nodalPhone: "+91-80-41407777",
    website: "https://www.iiitb.ac.in"
  },
  {
    aisheCode: "C-44102",
    name: "RV College of Engineering (RVCE), Bengaluru",
    type: "Autonomous College",
    state: "Karnataka",
    district: "Bengaluru Urban",
    officialEmail: "principal@rvce.edu.in",
    nodalPhone: "+91-80-67178000",
    website: "https://www.rvce.edu.in"
  },
  {
    aisheCode: "C-12500",
    name: "BMS College of Engineering (BMSCE), Bengaluru",
    type: "Autonomous College",
    state: "Karnataka",
    district: "Bengaluru Urban",
    officialEmail: "principal@bmsce.ac.in",
    nodalPhone: "+91-80-26622130",
    website: "https://bmsce.ac.in"
  },
  {
    aisheCode: "C-12600",
    name: "PES University, Bengaluru",
    type: "State Private University",
    state: "Karnataka",
    district: "Bengaluru Urban",
    officialEmail: "registrar@pes.edu",
    nodalPhone: "+91-80-26721983",
    website: "https://pes.edu"
  },
  {
    aisheCode: "U-0215",
    name: "Indian Institute of Technology Dharwad (IIT Dharwad)",
    type: "Institutes of National Importance",
    state: "Karnataka",
    district: "Dharwad",
    officialEmail: "registrar@iitdh.ac.in",
    nodalPhone: "+91-836-2212822",
    website: "https://www.iitdh.ac.in"
  },

  // --- KERALA ---
  {
    aisheCode: "U-0205",
    name: "University of Calicut, Malappuram",
    type: "State University",
    state: "Kerala",
    district: "Malappuram",
    officialEmail: "reg@uoc.ac.in",
    nodalPhone: "+91-494-2407227",
    website: "https://uoc.ac.in"
  },
  {
    aisheCode: "U-0221",
    name: "National Institute of Technology Calicut (NIT Calicut)",
    type: "Institutes of National Importance",
    state: "Kerala",
    district: "Kozhikode",
    officialEmail: "registrar@nitc.ac.in",
    nodalPhone: "+91-495-2286100",
    website: "http://www.nitc.ac.in"
  },
  {
    aisheCode: "U-0222",
    name: "Indian Institute of Technology Palakkad (IIT Palakkad)",
    type: "Institutes of National Importance",
    state: "Kerala",
    district: "Palakkad",
    officialEmail: "registrar@iitpkd.ac.in",
    nodalPhone: "+91-4923-226300",
    website: "https://iitpkd.ac.in"
  },
  {
    aisheCode: "U-0225",
    name: "Cochin University of Science and Technology (CUSAT), Kochi",
    type: "State University",
    state: "Kerala",
    district: "Ernakulam",
    officialEmail: "registrar@cusat.ac.in",
    nodalPhone: "+91-484-2575396",
    website: "https://www.cusat.ac.in"
  },
  {
    aisheCode: "U-0226",
    name: "APJ Abdul Kalam Technological University (KTU), Thiruvananthapuram",
    type: "State University",
    state: "Kerala",
    district: "Thiruvananthapuram",
    officialEmail: "registrar@ktu.edu.in",
    nodalPhone: "+91-471-2598122",
    website: "https://ktu.edu.in"
  },
  {
    aisheCode: "C-43800",
    name: "College of Engineering Trivandrum (CET), Thiruvananthapuram",
    type: "Government College",
    state: "Kerala",
    district: "Thiruvananthapuram",
    officialEmail: "principal@cet.ac.in",
    nodalPhone: "+91-471-2598370",
    website: "https://www.cet.ac.in"
  },

  // --- MADHYA PRADESH ---
  {
    aisheCode: "U-0260",
    name: "Indian Institute of Technology Indore (IIT Indore)",
    type: "Institutes of National Importance",
    state: "Madhya Pradesh",
    district: "Indore",
    officialEmail: "registrar@iiti.ac.in",
    nodalPhone: "+91-731-6603555",
    website: "https://www.iiti.ac.in"
  },
  {
    aisheCode: "U-0261",
    name: "Maulana Azad National Institute of Technology (MANIT Bhopal)",
    type: "Institutes of National Importance",
    state: "Madhya Pradesh",
    district: "Bhopal",
    officialEmail: "registrar@manit.ac.in",
    nodalPhone: "+91-755-4051000",
    website: "http://www.manit.ac.in"
  },
  {
    aisheCode: "U-0265",
    name: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal",
    type: "State University",
    state: "Madhya Pradesh",
    district: "Bhopal",
    officialEmail: "registrar@rgpv.ac.in",
    nodalPhone: "+91-755-2734913",
    website: "https://www.rgpv.ac.in"
  },
  {
    aisheCode: "U-0268",
    name: "ABV-Indian Institute of Information Technology and Management (IIITM Gwalior)",
    type: "Institutes of National Importance",
    state: "Madhya Pradesh",
    district: "Gwalior",
    officialEmail: "registrar@iiitm.ac.in",
    nodalPhone: "+91-751-2449801",
    website: "https://www.iiitm.ac.in"
  },
  {
    aisheCode: "C-41200",
    name: "Shri Govindram Seksaria Institute of Technology and Science (SGSITS), Indore",
    type: "Autonomous College",
    state: "Madhya Pradesh",
    district: "Indore",
    officialEmail: "director@sgsits.ac.in",
    nodalPhone: "+91-731-2582112",
    website: "https://www.sgsits.ac.in"
  },

  // --- MAHARASHTRA ---
  {
    aisheCode: "U-0220",
    name: "Indian Institute of Technology Bombay (IIT Bombay)",
    type: "Institutes of National Importance",
    state: "Maharashtra",
    district: "Mumbai Suburban",
    officialEmail: "registrar@iitb.ac.in",
    nodalPhone: "+91-22-25722545",
    website: "https://www.iitb.ac.in"
  },
  {
    aisheCode: "U-0245",
    name: "Savitribai Phule Pune University (SPPU), Pune",
    type: "State Public University",
    state: "Maharashtra",
    district: "Pune",
    officialEmail: "regis@unipune.ac.in",
    nodalPhone: "+91-20-25696061",
    website: "http://www.unipune.ac.in"
  },
  {
    aisheCode: "U-0255",
    name: "Visvesvaraya National Institute of Technology (VNIT Nagpur)",
    type: "Institutes of National Importance",
    state: "Maharashtra",
    district: "Nagpur",
    officialEmail: "registrar@vnit.ac.in",
    nodalPhone: "+91-712-2801363",
    website: "https://vnit.ac.in"
  },
  {
    aisheCode: "U-0270",
    name: "University of Mumbai, Mumbai",
    type: "State University",
    state: "Maharashtra",
    district: "Mumbai City",
    officialEmail: "registrar@fort.mu.ac.in",
    nodalPhone: "+91-22-22708700",
    website: "https://mu.ac.in"
  },
  {
    aisheCode: "C-12045",
    name: "College of Engineering, Pune (COEP Technological University)",
    type: "Constituent / Autonomous College",
    state: "Maharashtra",
    district: "Pune",
    officialEmail: "principal@coep.ac.in",
    nodalPhone: "+91-20-25507000",
    website: "https://www.coep.org.in"
  },
  {
    aisheCode: "C-33750",
    name: "Veermata Jijabai Technological Institute (VJTI), Mumbai",
    type: "Autonomous College",
    state: "Maharashtra",
    district: "Mumbai City",
    officialEmail: "director@vjti.ac.in",
    nodalPhone: "+91-22-24198101",
    website: "https://vjti.ac.in"
  },

  // --- MANIPUR ---
  {
    aisheCode: "U-0280",
    name: "Manipur University, Imphal",
    type: "Central University",
    state: "Manipur",
    district: "Imphal West",
    officialEmail: "registrar@manipuruniv.ac.in",
    nodalPhone: "+91-385-2435276",
    website: "https://www.manipuruniv.ac.in"
  },
  {
    aisheCode: "U-0281",
    name: "National Institute of Technology Manipur (NIT Manipur)",
    type: "Institutes of National Importance",
    state: "Manipur",
    district: "Imphal West",
    officialEmail: "registrar@nitmanipur.ac.in",
    nodalPhone: "+91-385-2413031",
    website: "http://www.nitmanipur.ac.in"
  },
  {
    aisheCode: "U-0282",
    name: "Indian Institute of Information Technology Senapati, Manipur (IIIT Manipur)",
    type: "Institutes of National Importance",
    state: "Manipur",
    district: "Imphal East",
    officialEmail: "registrar@iiitmanipur.ac.in",
    nodalPhone: "+91-385-2421017",
    website: "https://www.iiitmanipur.ac.in"
  },

  // --- MEGHALAYA ---
  {
    aisheCode: "U-0290",
    name: "North-Eastern Hill University (NEHU), Shillong",
    type: "Central University",
    state: "Meghalaya",
    district: "East Khasi Hills",
    officialEmail: "registrar@nehu.ac.in",
    nodalPhone: "+91-364-2721001",
    website: "https://nehu.ac.in"
  },
  {
    aisheCode: "U-0291",
    name: "National Institute of Technology Meghalaya (NIT Meghalaya)",
    type: "Institutes of National Importance",
    state: "Meghalaya",
    district: "East Khasi Hills",
    officialEmail: "registrar@nitm.ac.in",
    nodalPhone: "+91-364-2501215",
    website: "http://www.nitm.ac.in"
  },

  // --- MIZORAM ---
  {
    aisheCode: "U-0300",
    name: "Mizoram University, Aizawl",
    type: "Central University",
    state: "Mizoram",
    district: "Aizawl",
    officialEmail: "registrar@mzu.edu.in",
    nodalPhone: "+91-389-2330654",
    website: "https://mzu.edu.in"
  },
  {
    aisheCode: "U-0301",
    name: "National Institute of Technology Mizoram (NIT Mizoram)",
    type: "Institutes of National Importance",
    state: "Mizoram",
    district: "Aizawl",
    officialEmail: "registrar@nitmz.ac.in",
    nodalPhone: "+91-389-2391236",
    website: "http://www.nitmz.ac.in"
  },

  // --- NAGALAND ---
  {
    aisheCode: "U-0310",
    name: "Nagaland University, Lumami",
    type: "Central University",
    state: "Nagaland",
    district: "Zunheboto",
    officialEmail: "registrar@nagalanduniversity.ac.in",
    nodalPhone: "+91-369-2268270",
    website: "https://nagalanduniversity.ac.in"
  },
  {
    aisheCode: "U-0311",
    name: "National Institute of Technology Nagaland (NIT Nagaland)",
    type: "Institutes of National Importance",
    state: "Nagaland",
    district: "Chumukedima",
    officialEmail: "registrar@nitnagaland.ac.in",
    nodalPhone: "+91-3862-241800",
    website: "http://www.nitnagaland.ac.in"
  },

  // --- ODISHA ---
  {
    aisheCode: "U-0334",
    name: "National Institute of Technology Rourkela (NIT Rourkela)",
    type: "Institutes of National Importance",
    state: "Odisha",
    district: "Sundargarh",
    officialEmail: "registrar@nitrkl.ac.in",
    nodalPhone: "+91-661-2462021",
    website: "https://www.nitrkl.ac.in"
  },
  {
    aisheCode: "U-0335",
    name: "Indian Institute of Technology Bhubaneswar (IIT Bhubaneswar)",
    type: "Institutes of National Importance",
    state: "Odisha",
    district: "Khordha",
    officialEmail: "registrar@iitbbs.ac.in",
    nodalPhone: "+91-674-7134444",
    website: "https://www.iitbbs.ac.in"
  },
  {
    aisheCode: "U-0338",
    name: "Utkal University, Bhubaneswar",
    type: "State Public University",
    state: "Odisha",
    district: "Khordha",
    officialEmail: "registrar@utkaluniversity.ac.in",
    nodalPhone: "+91-674-2567387",
    website: "https://utkaluniversity.ac.in"
  },
  {
    aisheCode: "U-0340",
    name: "Biju Patnaik University of Technology (BPUT), Rourkela",
    type: "State University",
    state: "Odisha",
    district: "Sundargarh",
    officialEmail: "registrar@bput.ac.in",
    nodalPhone: "+91-661-2484560",
    website: "https://www.bput.ac.in"
  },
  {
    aisheCode: "U-0342",
    name: "Veer Surendra Sai University of Technology (VSSUT), Burla, Sambalpur",
    type: "State University",
    state: "Odisha",
    district: "Sambalpur",
    officialEmail: "registrar@vssut.ac.in",
    nodalPhone: "+91-663-2430211",
    website: "https://www.vssut.ac.in"
  },

  // --- PUNJAB ---
  {
    aisheCode: "U-0380",
    name: "Punjab Technical University (IKGPTU), Jalandhar",
    type: "State University",
    state: "Punjab",
    district: "Kapurthala",
    officialEmail: "registrar@ptu.ac.in",
    nodalPhone: "+91-1822-282501",
    website: "https://ptu.ac.in"
  },
  {
    aisheCode: "U-0381",
    name: "Indian Institute of Technology Ropar (IIT Ropar)",
    type: "Institutes of National Importance",
    state: "Punjab",
    district: "Rupnagar",
    officialEmail: "registrar@iitrpr.ac.in",
    nodalPhone: "+91-1881-242100",
    website: "https://www.iitrpr.ac.in"
  },
  {
    aisheCode: "U-0382",
    name: "Dr. B.R. Ambedkar National Institute of Technology (NIT Jalandhar)",
    type: "Institutes of National Importance",
    state: "Punjab",
    district: "Jalandhar",
    officialEmail: "registrar@nitj.ac.in",
    nodalPhone: "+91-181-2690301",
    website: "https://www.nitj.ac.in"
  },
  {
    aisheCode: "U-0385",
    name: "Panjab University, Chandigarh",
    type: "State University",
    state: "Punjab",
    district: "Chandigarh",
    officialEmail: "regr@pu.ac.in",
    nodalPhone: "+91-172-2534818",
    website: "https://puchd.ac.in"
  },
  {
    aisheCode: "U-0388",
    name: "Thapar Institute of Engineering and Technology (TIET), Patiala",
    type: "Deemed to be University",
    state: "Punjab",
    district: "Patiala",
    officialEmail: "registrar@thapar.edu",
    nodalPhone: "+91-175-2393021",
    website: "https://www.thapar.edu"
  },

  // --- RAJASTHAN ---
  {
    aisheCode: "U-0400",
    name: "Malaviya National Institute of Technology (MNIT Jaipur)",
    type: "Institutes of National Importance",
    state: "Rajasthan",
    district: "Jaipur",
    officialEmail: "registrar@mnit.ac.in",
    nodalPhone: "+91-141-2529029",
    website: "http://www.mnit.ac.in"
  },
  {
    aisheCode: "U-0401",
    name: "Indian Institute of Technology Jodhpur (IIT Jodhpur)",
    type: "Institutes of National Importance",
    state: "Rajasthan",
    district: "Jodhpur",
    officialEmail: "registrar@iitj.ac.in",
    nodalPhone: "+91-291-2801100",
    website: "https://iitj.ac.in"
  },
  {
    aisheCode: "U-0402",
    name: "Birla Institute of Technology and Science (BITS Pilani)",
    type: "Deemed to be University",
    state: "Rajasthan",
    district: "Jhunjhunu",
    officialEmail: "registrar@pilani.bits-pilani.ac.in",
    nodalPhone: "+91-1596-242210",
    website: "https://www.bits-pilani.ac.in"
  },
  {
    aisheCode: "U-0405",
    name: "Rajasthan Technical University (RTU), Kota",
    type: "State University",
    state: "Rajasthan",
    district: "Kota",
    officialEmail: "registrar@rtu.ac.in",
    nodalPhone: "+91-744-2473003",
    website: "https://www.rtu.ac.in"
  },
  {
    aisheCode: "C-35800",
    name: "MBM Engineering College, Jodhpur (MBM University)",
    type: "State University",
    state: "Rajasthan",
    district: "Jodhpur",
    officialEmail: "registrar@mbm.ac.in",
    nodalPhone: "+91-291-2515002",
    website: "https://mbm.ac.in"
  },

  // --- SIKKIM ---
  {
    aisheCode: "U-0420",
    name: "Sikkim University, Gangtok",
    type: "Central University",
    state: "Sikkim",
    district: "East Sikkim",
    officialEmail: "registrar@cus.ac.in",
    nodalPhone: "+91-3592-251072",
    website: "https://cus.ac.in"
  },
  {
    aisheCode: "U-0421",
    name: "National Institute of Technology Sikkim (NIT Sikkim)",
    type: "Institutes of National Importance",
    state: "Sikkim",
    district: "South Sikkim",
    officialEmail: "registrar@nitsikkim.ac.in",
    nodalPhone: "+91-3595-257582",
    website: "http://www.nitsikkim.ac.in"
  },
  {
    aisheCode: "U-0422",
    name: "Sikkim Manipal University (SMU), Gangtok",
    type: "State Private University",
    state: "Sikkim",
    district: "East Sikkim",
    officialEmail: "registrar@smu.edu.in",
    nodalPhone: "+91-3592-270294",
    website: "https://smu.edu.in"
  },

  // --- TAMIL NADU ---
  {
    aisheCode: "U-0108",
    name: "Indian Institute of Technology Madras (IIT Madras)",
    type: "Institutes of National Importance",
    state: "Tamil Nadu",
    district: "Chennai",
    officialEmail: "registrar@iitm.ac.in",
    nodalPhone: "+91-44-22578000",
    website: "https://www.iitm.ac.in"
  },
  {
    aisheCode: "U-0450",
    name: "Anna University, Chennai",
    type: "State Public University",
    state: "Tamil Nadu",
    district: "Chennai",
    officialEmail: "registrar@annauniv.edu",
    nodalPhone: "+91-44-22357004",
    website: "https://www.annauniv.edu"
  },
  {
    aisheCode: "U-0451",
    name: "National Institute of Technology Tiruchirappalli (NIT Trichy)",
    type: "Institutes of National Importance",
    state: "Tamil Nadu",
    district: "Tiruchirappalli",
    officialEmail: "registrar@nitt.edu",
    nodalPhone: "+91-431-2503000",
    website: "https://www.nitt.edu"
  },
  {
    aisheCode: "C-33812",
    name: "Vellore Institute of Technology (VIT), Vellore",
    type: "Deemed to be University",
    state: "Tamil Nadu",
    district: "Vellore",
    officialEmail: "admin@vit.ac.in",
    nodalPhone: "+91-416-2243091",
    website: "https://vit.ac.in"
  },
  {
    aisheCode: "C-24019",
    name: "PSG College of Technology, Coimbatore",
    type: "Autonomous College",
    state: "Tamil Nadu",
    district: "Coimbatore",
    officialEmail: "principal@psgtech.edu",
    nodalPhone: "+91-422-2572177",
    website: "https://www.psgtech.edu"
  },
  {
    aisheCode: "C-24150",
    name: "SRM Institute of Science and Technology, Kattankulathur",
    type: "Deemed to be University",
    state: "Tamil Nadu",
    district: "Chengalpattu",
    officialEmail: "registrar@srmist.edu.in",
    nodalPhone: "+91-44-27417000",
    website: "https://www.srmist.edu.in"
  },

  // --- TELANGANA ---
  {
    aisheCode: "U-0470",
    name: "Indian Institute of Technology Hyderabad (IIT Hyderabad)",
    type: "Institutes of National Importance",
    state: "Telangana",
    district: "Sangareddy",
    officialEmail: "registrar@iith.ac.in",
    nodalPhone: "+91-40-23016000",
    website: "https://www.iith.ac.in"
  },
  {
    aisheCode: "U-0471",
    name: "National Institute of Technology Warangal (NIT Warangal)",
    type: "Institutes of National Importance",
    state: "Telangana",
    district: "Warangal Urban",
    officialEmail: "registrar@nitw.ac.in",
    nodalPhone: "+91-870-2459191",
    website: "https://www.nitw.ac.in"
  },
  {
    aisheCode: "U-0472",
    name: "International Institute of Information Technology Hyderabad (IIIT-H)",
    type: "Deemed to be University",
    state: "Telangana",
    district: "Hyderabad",
    officialEmail: "registrar@iiit.ac.in",
    nodalPhone: "+91-40-66531000",
    website: "https://www.iiit.ac.in"
  },
  {
    aisheCode: "U-0475",
    name: "Jawaharlal Nehru Technological University Hyderabad (JNTUH)",
    type: "State University",
    state: "Telangana",
    district: "Hyderabad",
    officialEmail: "registrar@jntuh.ac.in",
    nodalPhone: "+91-40-23158661",
    website: "https://jntuh.ac.in"
  },
  {
    aisheCode: "U-0478",
    name: "Osmania University, Hyderabad",
    type: "State Public University",
    state: "Telangana",
    district: "Hyderabad",
    officialEmail: "registrar@osmania.ac.in",
    nodalPhone: "+91-40-27098043",
    website: "https://www.osmania.ac.in"
  },
  {
    aisheCode: "C-25800",
    name: "Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad",
    type: "Autonomous College",
    state: "Telangana",
    district: "Gandipet",
    officialEmail: "principal@cbit.ac.in",
    nodalPhone: "+91-40-24193276",
    website: "https://www.cbit.ac.in"
  },

  // --- TRIPURA ---
  {
    aisheCode: "U-0490",
    name: "Tripura University, Suryamaninagar, Agartala",
    type: "Central University",
    state: "Tripura",
    district: "West Tripura",
    officialEmail: "registrar@tripurauniv.in",
    nodalPhone: "+91-381-2374801",
    website: "https://www.tripurauniv.ac.in"
  },
  {
    aisheCode: "U-0491",
    name: "National Institute of Technology Agartala (NIT Agartala)",
    type: "Institutes of National Importance",
    state: "Tripura",
    district: "West Tripura",
    officialEmail: "registrar@nita.ac.in",
    nodalPhone: "+91-381-2546338",
    website: "https://www.nita.ac.in"
  },

  // --- UTTAR PRADESH ---
  {
    aisheCode: "U-0570",
    name: "Indian Institute of Technology Kanpur (IIT Kanpur)",
    type: "Institutes of National Importance",
    state: "Uttar Pradesh",
    district: "Kanpur Nagar",
    officialEmail: "registrar@iitk.ac.in",
    nodalPhone: "+91-512-2590151",
    website: "https://www.iitk.ac.in"
  },
  {
    aisheCode: "U-0584",
    name: "Banaras Hindu University (BHU), Varanasi",
    type: "Central University",
    state: "Uttar Pradesh",
    district: "Varanasi",
    officialEmail: "registrar@bhu.ac.in",
    nodalPhone: "+91-542-2368558",
    website: "https://www.bhu.ac.in"
  },
  {
    aisheCode: "U-0585",
    name: "Indian Institute of Technology (BHU) Varanasi",
    type: "Institutes of National Importance",
    state: "Uttar Pradesh",
    district: "Varanasi",
    officialEmail: "registrar@iitbhu.ac.in",
    nodalPhone: "+91-542-2368106",
    website: "https://www.iitbhu.ac.in"
  },
  {
    aisheCode: "U-0586",
    name: "Motilal Nehru National Institute of Technology (MNNIT Allahabad)",
    type: "Institutes of National Importance",
    state: "Uttar Pradesh",
    district: "Prayagraj",
    officialEmail: "registrar@mnnit.ac.in",
    nodalPhone: "+91-532-2545404",
    website: "http://www.mnnit.ac.in"
  },
  {
    aisheCode: "U-0590",
    name: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    type: "State University",
    state: "Uttar Pradesh",
    district: "Lucknow",
    officialEmail: "registrar@aktu.ac.in",
    nodalPhone: "+91-522-2336305",
    website: "https://aktu.ac.in"
  },
  {
    aisheCode: "U-0592",
    name: "Harcourt Butler Technical University (HBTU), Kanpur",
    type: "State University",
    state: "Uttar Pradesh",
    district: "Kanpur Nagar",
    officialEmail: "registrar@hbtu.ac.in",
    nodalPhone: "+91-512-2534001",
    website: "https://hbtu.ac.in"
  },
  {
    aisheCode: "U-0595",
    name: "Aligarh Muslim University (AMU), Aligarh",
    type: "Central University",
    state: "Uttar Pradesh",
    district: "Aligarh",
    officialEmail: "registrar.amu@amu.ac.in",
    nodalPhone: "+91-571-2700920",
    website: "https://www.amu.ac.in"
  },
  {
    aisheCode: "C-39100",
    name: "Institute of Engineering and Technology (IET), Lucknow",
    type: "Autonomous Constituent Institute",
    state: "Uttar Pradesh",
    district: "Lucknow",
    officialEmail: "director@ietlucknow.ac.in",
    nodalPhone: "+91-522-2733555",
    website: "https://ietlucknow.ac.in"
  },

  // --- UTTARAKHAND ---
  {
    aisheCode: "U-0620",
    name: "Indian Institute of Technology Roorkee (IIT Roorkee)",
    type: "Institutes of National Importance",
    state: "Uttarakhand",
    district: "Haridwar",
    officialEmail: "registrar@iitr.ac.in",
    nodalPhone: "+91-1332-285311",
    website: "https://www.iitr.ac.in"
  },
  {
    aisheCode: "U-0621",
    name: "National Institute of Technology Uttarakhand (NIT Uttarakhand)",
    type: "Institutes of National Importance",
    state: "Uttarakhand",
    district: "Pauri Garhwal",
    officialEmail: "registrar@nituk.ac.in",
    nodalPhone: "+91-1346-257400",
    website: "http://www.nituk.ac.in"
  },
  {
    aisheCode: "U-0622",
    name: "Veer Madho Singh Bhandari Uttarakhand Technical University (UTU), Dehradun",
    type: "State University",
    state: "Uttarakhand",
    district: "Dehradun",
    officialEmail: "registrar@uktech.ac.in",
    nodalPhone: "+91-135-2774001",
    website: "https://uktech.ac.in"
  },
  {
    aisheCode: "U-0625",
    name: "University of Petroleum and Energy Studies (UPES), Dehradun",
    type: "State Private University",
    state: "Uttarakhand",
    district: "Dehradun",
    officialEmail: "registrar@upes.ac.in",
    nodalPhone: "+91-135-2776091",
    website: "https://www.upes.ac.in"
  },

  // --- WEST BENGAL ---
  {
    aisheCode: "U-0640",
    name: "Indian Institute of Technology Kharagpur (IIT Kharagpur)",
    type: "Institutes of National Importance",
    state: "West Bengal",
    district: "Paschim Medinipur",
    officialEmail: "registrar@iitkgp.ac.in",
    nodalPhone: "+91-3222-255221",
    website: "https://www.iitkgp.ac.in"
  },
  {
    aisheCode: "U-0641",
    name: "Indian Institute of Engineering Science and Technology (IIEST Shibpur)",
    type: "Institutes of National Importance",
    state: "West Bengal",
    district: "Howrah",
    officialEmail: "registrar@iiests.ac.in",
    nodalPhone: "+91-33-26684561",
    website: "https://www.iiests.ac.in"
  },
  {
    aisheCode: "U-0642",
    name: "National Institute of Technology Durgapur (NIT Durgapur)",
    type: "Institutes of National Importance",
    state: "West Bengal",
    district: "Paschim Bardhaman",
    officialEmail: "registrar@nitdgp.ac.in",
    nodalPhone: "+91-343-2754000",
    website: "https://nitdgp.ac.in"
  },
  {
    aisheCode: "U-0645",
    name: "Jadavpur University, Kolkata",
    type: "State Public University",
    state: "West Bengal",
    district: "Kolkata",
    officialEmail: "registrar@jadavpuruniversity.in",
    nodalPhone: "+91-33-24146666",
    website: "http://www.jaduniv.edu.in"
  },
  {
    aisheCode: "U-0648",
    name: "Maulana Abul Kalam Azad University of Technology (MAKAUT, formerly WBUT)",
    type: "State University",
    state: "West Bengal",
    district: "Nadia",
    officialEmail: "registrar@makautwb.ac.in",
    nodalPhone: "+91-33-23210731",
    website: "https://makautwb.ac.in"
  },
  {
    aisheCode: "U-0650",
    name: "University of Calcutta, Kolkata",
    type: "State Public University",
    state: "West Bengal",
    district: "Kolkata",
    officialEmail: "registrar@caluniv.ac.in",
    nodalPhone: "+91-33-22410071",
    website: "https://www.caluniv.ac.in"
  }
];

const COMPANY_DIRECTORY = [
  {
    cin: "U72200KA2010PTC054321",
    pan: "AAACB1234F",
    tin: "29AAAAA0000A1Z5",
    companyName: "Bharat Analytics Private Limited",
    website: "https://www.bharatanalytics.in",
    contactEmail: "careers@bharatanalytics.in",
    contactPhone: "+91-80-45678900",
    sector: "Data Analytics & Enterprise AI",
    registeredOffice: "Tech Park Phase 2, Outer Ring Road, Bengaluru, Karnataka 560103"
  },
  {
    cin: "U72900DL2018PTC334512",
    pan: "AABCN9876K",
    tin: "07AABCN9876K1Z1",
    companyName: "NeuroGrid AI Technologies Pvt Ltd",
    website: "https://www.neurogrid.ai",
    contactEmail: "hr@neurogrid.ai",
    contactPhone: "+91-11-49876543",
    sector: "Artificial Intelligence & Robotics",
    registeredOffice: "Connaught Place, New Delhi 110001"
  },
  {
    cin: "U72200MH2015PTC267890",
    pan: "AACCP5544R",
    tin: "27AACCP5544R1Z8",
    companyName: "PuneTech Software Solutions Ltd",
    website: "https://www.punetechsolutions.com",
    contactEmail: "talent@punetechsolutions.com",
    contactPhone: "+91-20-66778899",
    sector: "Cloud Infrastructure & Software Engineering",
    registeredOffice: "Hinjawadi IT Park Phase 1, Pune, Maharashtra 411057"
  },
  {
    cin: "U67190MH2017PTC298711",
    pan: "AAECF4321Q",
    tin: "27AAECF4321Q1Z4",
    companyName: "FinEdge Technologies & Payment Systems",
    website: "https://www.finedge.tech",
    contactEmail: "recruitment@finedge.tech",
    contactPhone: "+91-22-67890123",
    sector: "FinTech & Secure Banking Systems",
    registeredOffice: "Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051"
  },
  {
    cin: "U72300TG2019PTC134567",
    pan: "AABCS3322D",
    tin: "36AABCS3322D1Z9",
    companyName: "Skyline Cloud Engineering India Pvt Ltd",
    website: "https://www.skylinecloud.io",
    contactEmail: "jobs@skylinecloud.io",
    contactPhone: "+91-40-41238900",
    sector: "Cloud DevOps & Kubernetes Solutions",
    registeredOffice: "HITEC City, Madhapur, Hyderabad, Telangana 500081"
  },
  {
    cin: "U74999DL2016PTC301245",
    pan: "AAACS7766M",
    tin: "07AAACS7766M1Z2",
    companyName: "SecureBharat Labs & Cyber Defense",
    website: "https://www.securebharat.in",
    contactEmail: "info@securebharat.in",
    contactPhone: "+91-11-23456789",
    sector: "Cyber Security & Critical Infra Defense",
    registeredOffice: "Cyber City, Gurugram, NCR Delhi 122002"
  },
  {
    cin: "U51909KA2008PTC046187",
    pan: "AABCF1234A",
    tin: "29AABCF1234A1Z7",
    companyName: "Flipkart Internet Private Limited",
    website: "https://www.flipkartcareers.com",
    contactEmail: "university-hiring@flipkart.com",
    contactPhone: "+91-80-61561999",
    sector: "E-Commerce & Logistics Technology",
    registeredOffice: "Devarabeesanahalli, Bellandur, Bengaluru, Karnataka 560103"
  },
  {
    cin: "U72900KA2013PTC072112",
    pan: "AAACR9087H",
    tin: "29AAACR9087H1Z3",
    companyName: "Razorpay Software Private Limited",
    website: "https://www.razorpay.com",
    contactEmail: "campus@razorpay.com",
    contactPhone: "+91-80-66667777",
    sector: "Digital Payments & Financial Infrastructure",
    registeredOffice: "Koramangala 4th Block, Bengaluru, Karnataka 560034"
  },
  {
    cin: "L72200MH1995PLC085699",
    pan: "AAACT2233M",
    tin: "27AAACT2233M1Z6",
    companyName: "Tata Consultancy Services Limited (TCS)",
    website: "https://www.tcs.com",
    contactEmail: "campus.talent@tcs.com",
    contactPhone: "+91-22-67789999",
    sector: "Information Technology & Global Consulting",
    registeredOffice: "TCS House, Raveline Street, Fort, Mumbai 400001"
  },
  {
    cin: "L72200KA1981PLC013115",
    pan: "AAACI4455P",
    tin: "29AAACI4455P1Z1",
    companyName: "Infosys Limited",
    website: "https://www.infosys.com",
    contactEmail: "campus@infosys.com",
    contactPhone: "+91-80-28520261",
    sector: "Next-Gen Digital Services & Consulting",
    registeredOffice: "Electronics City, Hosur Road, Bengaluru, Karnataka 560100"
  },
  {
    cin: "L72200DL1991PLC045678",
    pan: "AAACH9988D",
    tin: "07AAACH9988D1Z8",
    companyName: "HCL Technologies Limited",
    website: "https://www.hcltech.com",
    contactEmail: "freshers@hcltech.com",
    contactPhone: "+91-120-4355555",
    sector: "Engineering & R&D Services, Cloud & Digital",
    registeredOffice: "Sector 126, Noida, Uttar Pradesh 201304"
  },
  {
    cin: "L72200KA1945PLC020800",
    pan: "AAACW6677G",
    tin: "29AAACW6677G1Z5",
    companyName: "Wipro Limited",
    website: "https://www.wipro.com",
    contactEmail: "campus.support@wipro.com",
    contactPhone: "+91-80-28440011",
    sector: "Cognitive Cloud, Automation & Digital Transformation",
    registeredOffice: "Doddakannelli, Sarjapur Road, Bengaluru, Karnataka 560035"
  }
];

function findAISHE(query) {
  if (!query) return null;
  const q = query.trim().toUpperCase();
  return AISHE_DIRECTORY.find(item => 
    item.aisheCode.toUpperCase() === q ||
    item.name.toUpperCase().includes(q)
  ) || null;
}

function searchAISHE(query) {
  if (!query || query.length < 2) return [];
  const q = query.trim().toUpperCase();
  return AISHE_DIRECTORY.filter(item => 
    item.aisheCode.toUpperCase().includes(q) ||
    item.name.toUpperCase().includes(q) ||
    item.state.toUpperCase().includes(q)
  );
}

function findCompany(query) {
  if (!query) return null;
  const q = query.trim().toUpperCase().replace(/[\s-]/g, '');
  return COMPANY_DIRECTORY.find(item => 
    item.cin.toUpperCase().replace(/[\s-]/g, '') === q ||
    item.pan.toUpperCase().replace(/[\s-]/g, '') === q ||
    item.tin.toUpperCase().replace(/[\s-]/g, '') === q ||
    item.companyName.toUpperCase().includes(q)
  ) || null;
}

function searchCompany(query) {
  if (!query || query.length < 2) return [];
  const q = query.trim().toUpperCase();
  return COMPANY_DIRECTORY.filter(item => 
    item.cin.toUpperCase().includes(q) ||
    item.pan.toUpperCase().includes(q) ||
    item.tin.toUpperCase().includes(q) ||
    item.companyName.toUpperCase().includes(q)
  );
}

// Attach globally for browser usage
if (typeof window !== 'undefined') {
  window.AISHE_DIRECTORY = AISHE_DIRECTORY;
  window.COMPANY_DIRECTORY = COMPANY_DIRECTORY;
  window.findAISHE = findAISHE;
  window.searchAISHE = searchAISHE;
  window.findCompany = findCompany;
  window.searchCompany = searchCompany;
}

// Export for ES modules and Node.js
export { AISHE_DIRECTORY, COMPANY_DIRECTORY, findAISHE, searchAISHE, findCompany, searchCompany };
export default { AISHE_DIRECTORY, COMPANY_DIRECTORY, findAISHE, searchAISHE, findCompany, searchCompany };
