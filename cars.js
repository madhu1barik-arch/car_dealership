// ===== RAT MOTORS — Car Data =====
const CARS = [
  { id:1,  make:'BMW',         model:'M3 Competition',          year:2023, price:9500000,  color:'Frozen Black',       fuel:'Petrol',   transmission:'Automatic', mileage:0,     engine:'3.0L Twin-Turbo',     power:'510 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=160&h=112&fit=crop'],
    features:['Sunroof','Heated Seats','Apple CarPlay','Adaptive Cruise','Harman Kardon','M Driver Package','Carbon Fiber Trim','Launch Control'] },

  { id:2,  make:'Mercedes',    model:'C-Class AMG C63',         year:2023, price:7200000,  color:'Obsidian Black',     fuel:'Petrol',   transmission:'Automatic', mileage:0,     engine:'2.0L Turbo Hybrid',   power:'476 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1617654697667-f8d0d5d75ed8?w=160&h=112&fit=crop'],
    features:['360° Camera','MBUX Infotainment','Burmester Sound','Night Package','AMG Aerodynamics','Wireless Charging','Ambient Lighting','Head-Up Display'] },

  { id:3,  make:'Audi',        model:'Q8 e-tron Sportback',     year:2024, price:11500000, color:'Glacier White',      fuel:'Electric', transmission:'Automatic', mileage:0,     engine:'Dual Motor 114kWh',   power:'408 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=160&h=112&fit=crop'],
    features:['Panoramic Sunroof','Virtual Cockpit','Bang & Olufsen','Matrix LED','Air Suspension','Fast Charging','Quattro AWD','Lane Assist'] },

  { id:4,  make:'Porsche',     model:'911 Carrera S',           year:2022, price:14500000, color:'GT Silver Metallic', fuel:'Petrol',   transmission:'PDK',       mileage:8500,  engine:'3.0L Twin-Turbo',     power:'444 HP', seats:4, condition:'Used',
    img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=160&h=112&fit=crop'],
    features:['Sport Chrono','PASM','Sport Exhaust','Bose Surround','PCM Navigation','Rear Axle Steering','Carbon Ceramic Brakes','Leather Interior'] },

  { id:5,  make:'Toyota',      model:'Fortuner GR Sport',       year:2023, price:4800000,  color:'Midnight Blue',      fuel:'Diesel',   transmission:'Automatic', mileage:12000, engine:'2.8L Diesel',         power:'204 HP', seats:7, condition:'Used',
    img:'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=160&h=112&fit=crop'],
    features:['4WD','Sunroof','JBL Audio','Safety Sense','Digital MID','Ventilated Seats','Auto Dimming Mirror','Hill Assist Control'] },

  { id:6,  make:'Hyundai',     model:'Tucson N Line',           year:2024, price:2800000,  color:'Amazon Gray',        fuel:'Petrol',   transmission:'DCT',       mileage:0,     engine:'1.6L Turbo',          power:'178 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=160&h=112&fit=crop'],
    features:['Panoramic Roof','BlueLink','BOSE Premium Audio','ADAS','Digital Key','360 Camera','Heads-Up Display','Wireless CarPlay'] },

  { id:7,  make:'Land Rover',  model:'Defender 110 P400',       year:2023, price:12000000, color:'Gondwana Stone',     fuel:'Petrol',   transmission:'Automatic', mileage:5200,  engine:'3.0L P400',           power:'400 HP', seats:7, condition:'Used',
    img:'https://images.unsplash.com/photo-1548545738-41ea7f6c4d50?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1548545738-41ea7f6c4d50?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1548545738-41ea7f6c4d50?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=160&h=112&fit=crop'],
    features:['Air Suspension','Terrain Response 2','Pivi Pro','Meridian Sound','Wade Sensing','3D Surround Camera','ClearSight Mirror','Cold Climate Pack'] },

  { id:8,  make:'Honda',       model:'Civic Type R',            year:2023, price:4700000,  color:'Championship White', fuel:'Petrol',   transmission:'Manual',    mileage:3000,  engine:'2.0L VTEC Turbo',     power:'315 HP', seats:5, condition:'Used',
    img:'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=160&h=112&fit=crop'],
    features:['Brembo Brakes','Adaptive Dampers','Honda Sensing','Wireless CarPlay','12.3" Touchscreen','Alcantara Seats','Sport Mode','Rev Match Control'] },

  { id:9,  make:'Tesla',       model:'Model 3 Performance',     year:2024, price:5500000,  color:'Pearl White',        fuel:'Electric', transmission:'Automatic', mileage:0,     engine:'Dual Motor',          power:'513 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1571066812602-22f5e3cc73f5?w=160&h=112&fit=crop'],
    features:['Autopilot','15" Touchscreen','Premium Audio','Glass Roof','OTA Updates','Sentry Mode','Dog Mode','Track Mode'] },

  { id:10, make:'Kia',         model:'EV6 GT',                  year:2024, price:6500000,  color:'Yacht Blue',         fuel:'Electric', transmission:'Automatic', mileage:0,     engine:'Dual Motor 77.4kWh',  power:'585 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1617654697667-f8d0d5d75ed8?w=160&h=112&fit=crop'],
    features:['Vehicle-to-Load','AR HUD','Meridian Sound','Panoramic Roof','Highway Driving Assist','Remote Smart Park','800V Architecture','Ultra-Fast Charging'] },

  { id:11, make:'BMW',         model:'X5 M Competition',        year:2022, price:8900000,  color:'Carbon Black',       fuel:'Petrol',   transmission:'Automatic', mileage:18000, engine:'4.4L V8 TwinPower',   power:'617 HP', seats:5, condition:'Used',
    img:'https://images.unsplash.com/photo-1619362280904-a4c49b6fbbb8?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1619362280904-a4c49b6fbbb8?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1619362280904-a4c49b6fbbb8?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&h=112&fit=crop'],
    features:['Sky Lounge Panoramic','Bowers & Wilkins','Laser Lights','xDrive AWD','Driving Assistant Pro','Harman Kardon','Gesture Control','5-Zone Climate'] },

  { id:12, make:'Maruti',      model:'Grand Vitara Hybrid',     year:2024, price:1500000,  color:'Opulent Red',        fuel:'Hybrid',   transmission:'Automatic', mileage:0,     engine:'1.5L Strong Hybrid',  power:'116 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=160&h=112&fit=crop'],
    features:['Heads-Up Display','360 View Camera','Arkamys Audio','Sunroof','Connected Car Tech','Ventilated Seats','USB-C Fast Charge','Auto-Dimming IRVM'] },

  { id:13, make:'Ferrari',     model:'Roma Coupe',              year:2023, price:25000000, color:'Rosso Corsa',        fuel:'Petrol',   transmission:'Automatic', mileage:2200,  engine:'3.9L V8 Bi-Turbo',    power:'620 HP', seats:4, condition:'Used',
    img:'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=160&h=112&fit=crop'],
    features:['Ferrari Dynamic Enhancer','Manettino Dial','Daytona Seats','Carbon Fibre Interior','JBL Premium Sound','Brembo Carbon Brakes','Launch Control','Race Mode'] },

  { id:14, make:'Lamborghini', model:'Urus Performante',        year:2023, price:32000000, color:'Arancio Borealis',   fuel:'Petrol',   transmission:'Automatic', mileage:4100,  engine:'4.0L V8 Bi-Turbo',    power:'666 HP', seats:5, condition:'Used',
    img:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=160&h=112&fit=crop'],
    features:['ANIMA Selector','Terra/Neve/Sabbia Modes','Alcantara Cabin','23" Forged Wheels','Night Vision','Bang & Olufsen 3D','Carbon Package','Rear Axle Steering'] },

  { id:15, make:'Ford',        model:'Mustang GT500',           year:2022, price:6800000,  color:'Grabber Blue',       fuel:'Petrol',   transmission:'Manual',    mileage:9800,  engine:'5.2L Supercharged V8', power:'760 HP', seats:4, condition:'Used',
    img:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=160&h=112&fit=crop'],
    features:['MagneRide Dampers','Brembo Front Brakes','Recaro Seats','B&O Play Audio','Active Valve Exhaust','Track Apps','Launch Control','Line Lock'] },

  { id:16, make:'Range Rover', model:'Sport P530 Autobiography',year:2024, price:19500000, color:'Fuji White',         fuel:'Petrol',   transmission:'Automatic', mileage:0,     engine:'5.0L Supercharged V8', power:'530 HP', seats:5, condition:'New',
    img:'https://images.unsplash.com/photo-1561049600-f90030b8f96a?w=600&h=375&fit=crop&q=80',
    imgs:['https://images.unsplash.com/photo-1561049600-f90030b8f96a?w=800&h=500&fit=crop&q=80','https://images.unsplash.com/photo-1561049600-f90030b8f96a?w=160&h=112&fit=crop','https://images.unsplash.com/photo-1548545738-41ea7f6c4d50?w=160&h=112&fit=crop'],
    features:['Terrain Response 3','Meridian Signature 3D','Executive Class Rear','Pivi Pro+','SV Bespoke Interior','Ambient Lighting','Air Suspension','Night Vision'] },
];
