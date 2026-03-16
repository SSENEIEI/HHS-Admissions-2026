/**
 * Thai Address Data — Provinces, Districts, Sub-districts
 * Comprehensive data for ประจวบคีรีขันธ์ and major provinces
 */
const THAI_ADDRESS_DATA = [
    {
        name: 'กรุงเทพมหานคร',
        districts: [
            { name: 'พระนคร', subDistricts: [
                { name: 'พระบรมมหาราชวัง', zip: '10200' }, { name: 'วังบูรพาภิรมย์', zip: '10200' },
                { name: 'วัดราชบพิธ', zip: '10200' }, { name: 'สำราญราษฎร์', zip: '10200' },
                { name: 'ศาลเจ้าพ่อเสือ', zip: '10200' }, { name: 'เสาชิงช้า', zip: '10200' },
                { name: 'บวรนิเวศ', zip: '10200' }, { name: 'ตลาดยอด', zip: '10200' },
                { name: 'ชนะสงคราม', zip: '10200' }, { name: 'บ้านพานถม', zip: '10200' },
                { name: 'บางขุนพรหม', zip: '10200' }, { name: 'วัดสามพระยา', zip: '10200' }
            ]},
            { name: 'ดุสิต', subDistricts: [
                { name: 'ดุสิต', zip: '10300' }, { name: 'วชิรพยาบาล', zip: '10300' },
                { name: 'สวนจิตรลดา', zip: '10300' }, { name: 'สี่แยกมหานาค', zip: '10300' },
                { name: 'ถนนนครไชยศรี', zip: '10300' }
            ]},
            { name: 'หนองจอก', subDistricts: [
                { name: 'กระทุ่มราย', zip: '10530' }, { name: 'หนองจอก', zip: '10530' },
                { name: 'คลองสิบ', zip: '10530' }, { name: 'คลองสิบสอง', zip: '10530' },
                { name: 'โคกแฝด', zip: '10530' }, { name: 'คู้ฝั่งเหนือ', zip: '10530' },
                { name: 'ลำผักชี', zip: '10530' }, { name: 'ลำต้อยติ่ง', zip: '10530' }
            ]},
            { name: 'บางรัก', subDistricts: [
                { name: 'มหาพฤฒาราม', zip: '10500' }, { name: 'สีลม', zip: '10500' },
                { name: 'สุริยวงศ์', zip: '10500' }, { name: 'บางรัก', zip: '10500' },
                { name: 'สี่พระยา', zip: '10500' }
            ]},
            { name: 'บางเขน', subDistricts: [
                { name: 'อนุสาวรีย์', zip: '10220' }, { name: 'ท่าแร้ง', zip: '10220' }
            ]},
            { name: 'บางกะปิ', subDistricts: [
                { name: 'คลองจั่น', zip: '10240' }, { name: 'หัวหมาก', zip: '10240' }
            ]},
            { name: 'ปทุมวัน', subDistricts: [
                { name: 'รองเมือง', zip: '10330' }, { name: 'วังใหม่', zip: '10330' },
                { name: 'ปทุมวัน', zip: '10330' }, { name: 'ลุมพินี', zip: '10330' }
            ]},
            { name: 'ป้อมปราบศัตรูพ่าย', subDistricts: [
                { name: 'ป้อมปราบ', zip: '10100' }, { name: 'วัดโสมนัส', zip: '10100' },
                { name: 'คลองมหานาค', zip: '10100' }, { name: 'บ้านบาตร', zip: '10100' },
                { name: 'วัดเทพศิรินทร์', zip: '10100' }
            ]},
            { name: 'พระโขนง', subDistricts: [
                { name: 'บางจาก', zip: '10260' }
            ]},
            { name: 'มีนบุรี', subDistricts: [
                { name: 'มีนบุรี', zip: '10510' }, { name: 'แสนแสบ', zip: '10510' }
            ]},
            { name: 'ลาดกระบัง', subDistricts: [
                { name: 'ลาดกระบัง', zip: '10520' }, { name: 'คลองสองต้นนุ่น', zip: '10520' },
                { name: 'คลองสามประเวศ', zip: '10520' }, { name: 'ลำปลาทิว', zip: '10520' },
                { name: 'ทับยาว', zip: '10520' }, { name: 'ขุมทอง', zip: '10520' }
            ]},
            { name: 'จตุจักร', subDistricts: [
                { name: 'ลาดยาว', zip: '10900' }, { name: 'เสนานิคม', zip: '10900' },
                { name: 'จันทรเกษม', zip: '10900' }, { name: 'จอมพล', zip: '10900' },
                { name: 'จตุจักร', zip: '10900' }
            ]},
            { name: 'บางซื่อ', subDistricts: [
                { name: 'บางซื่อ', zip: '10800' }, { name: 'วงศ์สว่าง', zip: '10800' }
            ]},
            { name: 'จอมทอง', subDistricts: [
                { name: 'บางขุนเทียน', zip: '10150' }, { name: 'บางค้อ', zip: '10150' },
                { name: 'บางมด', zip: '10150' }, { name: 'จอมทอง', zip: '10150' }
            ]},
            { name: 'ดอนเมือง', subDistricts: [
                { name: 'สีกัน', zip: '10210' }, { name: 'ดอนเมือง', zip: '10210' },
                { name: 'สนามบิน', zip: '10210' }
            ]},
            { name: 'ราชเทวี', subDistricts: [
                { name: 'ทุ่งพญาไท', zip: '10400' }, { name: 'ถนนพญาไท', zip: '10400' },
                { name: 'ถนนเพชรบุรี', zip: '10400' }, { name: 'มักกะสัน', zip: '10400' }
            ]},
            { name: 'ลาดพร้าว', subDistricts: [
                { name: 'ลาดพร้าว', zip: '10230' }, { name: 'จรเข้บัว', zip: '10230' }
            ]},
            { name: 'วัฒนา', subDistricts: [
                { name: 'คลองเตยเหนือ', zip: '10110' }, { name: 'คลองตัน', zip: '10110' },
                { name: 'พระโขนงเหนือ', zip: '10110' }
            ]},
            { name: 'บางแค', subDistricts: [
                { name: 'บางแค', zip: '10160' }, { name: 'บางแคเหนือ', zip: '10160' },
                { name: 'บางไผ่', zip: '10160' }, { name: 'หลักสอง', zip: '10160' }
            ]},
            { name: 'หลักสี่', subDistricts: [
                { name: 'ทุ่งสองห้อง', zip: '10210' }, { name: 'ตลาดบางเขน', zip: '10210' }
            ]},
            { name: 'สายไหม', subDistricts: [
                { name: 'สายไหม', zip: '10220' }, { name: 'ออเงิน', zip: '10220' },
                { name: 'คลองถนน', zip: '10220' }
            ]},
            { name: 'คันนายาว', subDistricts: [
                { name: 'คันนายาว', zip: '10230' }, { name: 'รามอินทรา', zip: '10230' }
            ]},
            { name: 'สะพานสูง', subDistricts: [
                { name: 'สะพานสูง', zip: '10240' }
            ]},
            { name: 'วังทองหลาง', subDistricts: [
                { name: 'วังทองหลาง', zip: '10310' }
            ]},
            { name: 'คลองสามวา', subDistricts: [
                { name: 'สามวาตะวันตก', zip: '10510' }, { name: 'สามวาตะวันออก', zip: '10510' },
                { name: 'บางชัน', zip: '10510' }, { name: 'ทรายกองดิน', zip: '10510' },
                { name: 'ทรายกองดินใต้', zip: '10510' }
            ]},
            { name: 'บางนา', subDistricts: [
                { name: 'บางนาเหนือ', zip: '10260' }, { name: 'บางนาใต้', zip: '10260' }
            ]},
            { name: 'ทวีวัฒนา', subDistricts: [
                { name: 'ทวีวัฒนา', zip: '10170' }, { name: 'ศาลาธรรมสพน์', zip: '10170' }
            ]},
            { name: 'ทุ่งครุ', subDistricts: [
                { name: 'บางมด', zip: '10140' }, { name: 'ทุ่งครุ', zip: '10140' }
            ]},
            { name: 'บางบอน', subDistricts: [
                { name: 'บางบอนเหนือ', zip: '10150' }, { name: 'บางบอนใต้', zip: '10150' },
                { name: 'คลองบางพราน', zip: '10150' }, { name: 'คลองบางบอน', zip: '10150' }
            ]}
        ]
    },
    {
        name: 'ประจวบคีรีขันธ์',
        districts: [
            { name: 'เมืองประจวบคีรีขันธ์', subDistricts: [
                { name: 'ประจวบคีรีขันธ์', zip: '77000' }, { name: 'เกาะหลัก', zip: '77000' },
                { name: 'คลองวาฬ', zip: '77000' }, { name: 'ห้วยทราย', zip: '77000' },
                { name: 'อ่าวน้อย', zip: '77210' }, { name: 'บ่อนอก', zip: '77210' }
            ]},
            { name: 'กุยบุรี', subDistricts: [
                { name: 'กุยบุรี', zip: '77150' }, { name: 'กุยเหนือ', zip: '77150' },
                { name: 'เขาแดง', zip: '77150' }, { name: 'ดอนยายหนู', zip: '77150' },
                { name: 'สามกระทาย', zip: '77150' }, { name: 'หาดขาม', zip: '77150' }
            ]},
            { name: 'ทับสะแก', subDistricts: [
                { name: 'ทับสะแก', zip: '77130' }, { name: 'อ่างทอง', zip: '77130' },
                { name: 'นาหูกวาง', zip: '77130' }, { name: 'เขาล้าน', zip: '77130' },
                { name: 'ห้วยยาง', zip: '77130' }, { name: 'แสงอรุณ', zip: '77130' }
            ]},
            { name: 'บางสะพาน', subDistricts: [
                { name: 'กำเนิดนพคุณ', zip: '77140' }, { name: 'พงศ์ประศาสน์', zip: '77140' },
                { name: 'ร่อนทอง', zip: '77230' }, { name: 'ธงชัย', zip: '77190' },
                { name: 'ชัยเกษม', zip: '77190' }, { name: 'ทองมงคล', zip: '77230' },
                { name: 'แม่รำพึง', zip: '77140' }
            ]},
            { name: 'บางสะพานน้อย', subDistricts: [
                { name: 'ปากแพรก', zip: '77170' }, { name: 'บางสะพาน', zip: '77170' },
                { name: 'ทรายทอง', zip: '77170' }, { name: 'ช้างแรก', zip: '77170' },
                { name: 'ไชยราช', zip: '77170' }
            ]},
            { name: 'ปราณบุรี', subDistricts: [
                { name: 'ปราณบุรี', zip: '77120' }, { name: 'เขาน้อย', zip: '77120' },
                { name: 'ปากน้ำปราณ', zip: '77220' }, { name: 'หนองตาแต้ม', zip: '77120' },
                { name: 'วังก์พง', zip: '77120' }, { name: 'เขาจ้าว', zip: '77120' }
            ]},
            { name: 'หัวหิน', subDistricts: [
                { name: 'หัวหิน', zip: '77110' },
                { name: 'หนองแก', zip: '77110' },
                { name: 'หินเหล็กไฟ', zip: '77110' },
                { name: 'ทับใต้', zip: '77110' },
                { name: 'หนองพลับ', zip: '77110' },
                { name: 'ห้วยสัตว์ใหญ่', zip: '77110' },
                { name: 'บึงนคร', zip: '77110' }
            ]},
            { name: 'สามร้อยยอด', subDistricts: [
                { name: 'สามร้อยยอด', zip: '77180' }, { name: 'ศาลาลัย', zip: '77180' },
                { name: 'ไร่เก่า', zip: '77180' }, { name: 'ศิลาลอย', zip: '77180' },
                { name: 'ไร่ใหม่', zip: '77180' }
            ]}
        ]
    },
    {
        name: 'เพชรบุรี',
        districts: [
            { name: 'เมืองเพชรบุรี', subDistricts: [
                { name: 'ท่าราบ', zip: '76000' }, { name: 'คลองกระแชง', zip: '76000' },
                { name: 'บ้านหม้อ', zip: '76000' }, { name: 'หัวสะพาน', zip: '76000' },
                { name: 'ต้นมะม่วง', zip: '76000' }, { name: 'ช่องสะแก', zip: '76000' },
                { name: 'นาพันสาม', zip: '76000' }, { name: 'ธงชัย', zip: '76000' },
                { name: 'บ้านกุ่ม', zip: '76000' }, { name: 'หนองโสน', zip: '76000' },
                { name: 'ไร่ส้ม', zip: '76000' }, { name: 'เวียงคอย', zip: '76000' },
                { name: 'บางจาน', zip: '76000' }, { name: 'นาวุ้ง', zip: '76000' },
                { name: 'สำมะโรง', zip: '76000' }, { name: 'โพพระ', zip: '76000' },
                { name: 'หาดเจ้าสำราญ', zip: '76100' }, { name: 'หนองขนาน', zip: '76000' },
                { name: 'ท่าแร้ง', zip: '76000' }, { name: 'ท่าแร้งออก', zip: '76000' }
            ]},
            { name: 'เขาย้อย', subDistricts: [
                { name: 'เขาย้อย', zip: '76140' }, { name: 'สระพัง', zip: '76140' },
                { name: 'บางเค็ม', zip: '76140' }, { name: 'ทับคาง', zip: '76140' },
                { name: 'หนองปลาไหล', zip: '76140' }, { name: 'หนองปรง', zip: '76140' },
                { name: 'หนองชุมพล', zip: '76140' }, { name: 'ห้วยโรง', zip: '76140' },
                { name: 'ห้วยท่าช้าง', zip: '76140' }, { name: 'หนองชุมพลเหนือ', zip: '76140' }
            ]},
            { name: 'หนองหญ้าปล้อง', subDistricts: [
                { name: 'หนองหญ้าปล้อง', zip: '76160' }, { name: 'ยางน้ำกลัดเหนือ', zip: '76160' },
                { name: 'ยางน้ำกลัดใต้', zip: '76160' }, { name: 'ท่าตะคร้อ', zip: '76160' }
            ]},
            { name: 'ชะอำ', subDistricts: [
                { name: 'ชะอำ', zip: '76120' }, { name: 'บางเก่า', zip: '76120' },
                { name: 'นายาง', zip: '76120' }, { name: 'เขาใหญ่', zip: '76120' },
                { name: 'หนองศาลา', zip: '76120' }, { name: 'ห้วยทรายเหนือ', zip: '76120' },
                { name: 'ไร่ใหม่พัฒนา', zip: '76120' }, { name: 'สามพระยา', zip: '76120' },
                { name: 'ดอนขุนห้วย', zip: '76120' }
            ]},
            { name: 'ท่ายาง', subDistricts: [
                { name: 'ท่ายาง', zip: '76130' }, { name: 'ท่าคอย', zip: '76130' },
                { name: 'ยางหย่อง', zip: '76130' }, { name: 'หนองจอก', zip: '76130' },
                { name: 'มาบปลาเค้า', zip: '76130' }, { name: 'ท่าไม้รวก', zip: '76130' },
                { name: 'วังไคร้', zip: '76130' }, { name: 'กลัดหลวง', zip: '76130' },
                { name: 'ปึกเตียน', zip: '76130' }, { name: 'เขากระปุก', zip: '76130' },
                { name: 'ท่าแลง', zip: '76130' }, { name: 'บ้านในดง', zip: '76130' }
            ]},
            { name: 'บ้านลาด', subDistricts: [
                { name: 'บ้านลาด', zip: '76150' }, { name: 'บ้านหาด', zip: '76150' },
                { name: 'บ้านทาน', zip: '76150' }, { name: 'ตำหรุ', zip: '76150' },
                { name: 'สมอพลือ', zip: '76150' }, { name: 'ไร่มะขาม', zip: '76150' },
                { name: 'ท่าเสน', zip: '76150' }, { name: 'หนองกะปุ', zip: '76150' },
                { name: 'หนองกระเจ็ด', zip: '76150' }, { name: 'ลาดโพธิ์', zip: '76150' },
                { name: 'สะพานไกร', zip: '76150' }, { name: 'ไร่โคก', zip: '76150' },
                { name: 'โรงเข้', zip: '76150' }, { name: 'ไร่สะท้อน', zip: '76150' },
                { name: 'ห้วยข้อง', zip: '76150' }, { name: 'ท่าช้าง', zip: '76150' },
                { name: 'ถ้ำรงค์', zip: '76150' }, { name: 'หนองคอไก่', zip: '76150' }
            ]},
            { name: 'บ้านแหลม', subDistricts: [
                { name: 'บ้านแหลม', zip: '76110' }, { name: 'บางขุนไทร', zip: '76110' },
                { name: 'ปากทะเล', zip: '76110' }, { name: 'บางแก้ว', zip: '76110' },
                { name: 'แหลมผักเบี้ย', zip: '76100' }, { name: 'บางตะบูน', zip: '76110' },
                { name: 'บางตะบูนออก', zip: '76110' }, { name: 'บางครก', zip: '76110' },
                { name: 'ท่าแร้ง', zip: '76110' }
            ]},
            { name: 'แก่งกระจาน', subDistricts: [
                { name: 'แก่งกระจาน', zip: '76170' }, { name: 'สองพี่น้อง', zip: '76170' },
                { name: 'วังจันทร์', zip: '76170' }, { name: 'ป่าเด็ง', zip: '76170' },
                { name: 'พุสวรรค์', zip: '76170' }, { name: 'ห้วยแม่เพรียง', zip: '76170' }
            ]}
        ]
    },
    {
        name: 'ชลบุรี',
        districts: [
            { name: 'เมืองชลบุรี', subDistricts: [
                { name: 'บางปลาสร้อย', zip: '20000' }, { name: 'มะขามหย่ง', zip: '20000' },
                { name: 'บ้านโขด', zip: '20000' }, { name: 'แสนสุข', zip: '20130' },
                { name: 'บ้านสวน', zip: '20000' }, { name: 'หนองรี', zip: '20000' },
                { name: 'นาป่า', zip: '20000' }, { name: 'หนองข้างคอก', zip: '20000' },
                { name: 'ดอนหัวฬ่อ', zip: '20000' }, { name: 'หนองไม้แดง', zip: '20000' },
                { name: 'บางทราย', zip: '20000' }, { name: 'คลองตำหรุ', zip: '20000' },
                { name: 'เหมือง', zip: '20130' }, { name: 'บ้านปึก', zip: '20130' },
                { name: 'ห้วยกะปิ', zip: '20000' }, { name: 'เสม็ด', zip: '20000' },
                { name: 'อ่างศิลา', zip: '20000' }, { name: 'สำนักบก', zip: '20000' }
            ]},
            { name: 'บ้านบึง', subDistricts: [
                { name: 'บ้านบึง', zip: '20170' }, { name: 'คลองกิ่ว', zip: '20220' },
                { name: 'มาบไผ่', zip: '20170' }, { name: 'หนองซ้ำซาก', zip: '20170' },
                { name: 'หนองบอนแดง', zip: '20170' }, { name: 'หนองชาก', zip: '20170' },
                { name: 'หนองอิรุณ', zip: '20220' }, { name: 'หนองไผ่แก้ว', zip: '20220' }
            ]},
            { name: 'หนองใหญ่', subDistricts: [
                { name: 'หนองใหญ่', zip: '20190' }, { name: 'คลองพลู', zip: '20190' },
                { name: 'หนองเสือช้าง', zip: '20190' }, { name: 'ห้างสูง', zip: '20190' },
                { name: 'เขาซก', zip: '20190' }
            ]},
            { name: 'บางละมุง', subDistricts: [
                { name: 'บางละมุง', zip: '20150' }, { name: 'หนองปรือ', zip: '20150' },
                { name: 'หนองปลาไหล', zip: '20150' }, { name: 'โป่ง', zip: '20150' },
                { name: 'เขาไม้แก้ว', zip: '20150' }, { name: 'ห้วยใหญ่', zip: '20150' },
                { name: 'ตะเคียนเตี้ย', zip: '20150' }, { name: 'นาเกลือ', zip: '20150' }
            ]},
            { name: 'พานทอง', subDistricts: [
                { name: 'พานทอง', zip: '20160' }, { name: 'หนองตำลึง', zip: '20160' },
                { name: 'มาบโป่ง', zip: '20160' }, { name: 'หนองกะขะ', zip: '20160' },
                { name: 'หนองหงษ์', zip: '20160' }, { name: 'โคกขี้หนอน', zip: '20160' },
                { name: 'บ้านเก่า', zip: '20160' }, { name: 'หน้าประดู่', zip: '20160' },
                { name: 'บางนาง', zip: '20160' }, { name: 'เกาะลอย', zip: '20160' },
                { name: 'บางหัก', zip: '20160' }
            ]},
            { name: 'พนัสนิคม', subDistricts: [
                { name: 'พนัสนิคม', zip: '20140' }, { name: 'หน้าพระธาตุ', zip: '20140' },
                { name: 'วัดหลวง', zip: '20140' }, { name: 'บ้านเซิด', zip: '20140' },
                { name: 'นาเริก', zip: '20140' }, { name: 'หมอนนาง', zip: '20140' },
                { name: 'สระสี่เหลี่ยม', zip: '20140' }, { name: 'วัดโบสถ์', zip: '20140' },
                { name: 'กุฎโง้ง', zip: '20140' }, { name: 'หัวถนน', zip: '20140' },
                { name: 'ท่าข้าม', zip: '20140' }, { name: 'หนองปรือ', zip: '20140' },
                { name: 'หนองขยาด', zip: '20140' }, { name: 'ทุ่งขวาง', zip: '20140' },
                { name: 'โคกเพลาะ', zip: '20140' }, { name: 'ไร่หลักทอง', zip: '20140' },
                { name: 'นามะตูม', zip: '20140' }
            ]},
            { name: 'ศรีราชา', subDistricts: [
                { name: 'ศรีราชา', zip: '20110' }, { name: 'สุรศักดิ์', zip: '20110' },
                { name: 'ทุ่งสุขลา', zip: '20230' }, { name: 'บึง', zip: '20230' },
                { name: 'หนองขาม', zip: '20110' }, { name: 'เขาคันทรง', zip: '20110' },
                { name: 'บางพระ', zip: '20110' }, { name: 'บ่อวิน', zip: '20230' }
            ]},
            { name: 'เกาะสีชัง', subDistricts: [
                { name: 'ท่าเทววงษ์', zip: '20120' }
            ]},
            { name: 'สัตหีบ', subDistricts: [
                { name: 'สัตหีบ', zip: '20180' }, { name: 'นาจอมเทียน', zip: '20250' },
                { name: 'พลูตาหลวง', zip: '20180' }, { name: 'บางเสร่', zip: '20250' },
                { name: 'แสมสาร', zip: '20180' }
            ]},
            { name: 'บ่อทอง', subDistricts: [
                { name: 'บ่อทอง', zip: '20270' }, { name: 'วัดสุวรรณ', zip: '20270' },
                { name: 'บ่อกวางทอง', zip: '20270' }, { name: 'ธาตุทอง', zip: '20270' },
                { name: 'เกษตรสุวรรณ', zip: '20270' }, { name: 'พลวงทอง', zip: '20270' }
            ]},
            { name: 'เกาะจันทร์', subDistricts: [
                { name: 'เกาะจันทร์', zip: '20240' }, { name: 'ท่าบุญมี', zip: '20240' }
            ]}
        ]
    },
    {
        name: 'นครปฐม',
        districts: [
            { name: 'เมืองนครปฐม', subDistricts: [
                { name: 'พระปฐมเจดีย์', zip: '73000' }, { name: 'บางแขม', zip: '73000' },
                { name: 'พระประโทน', zip: '73000' }, { name: 'ธรรมศาลา', zip: '73000' },
                { name: 'ตาก้อง', zip: '73000' }, { name: 'มาบแค', zip: '73000' },
                { name: 'สนามจันทร์', zip: '73000' }, { name: 'ดอนยายหอม', zip: '73000' },
                { name: 'ถนนขาด', zip: '73000' }, { name: 'บ่อพลับ', zip: '73000' },
                { name: 'นครปฐม', zip: '73000' }, { name: 'วังเย็น', zip: '73000' },
                { name: 'โพรงมะเดื่อ', zip: '73000' }, { name: 'ลำพยา', zip: '73000' },
                { name: 'สระกะเทียม', zip: '73000' }, { name: 'สวนป่าน', zip: '73000' },
                { name: 'ห้วยจรเข้', zip: '73000' }, { name: 'ทัพหลวง', zip: '73000' },
                { name: 'หนองงูเหลือม', zip: '73000' }, { name: 'บ้านยาง', zip: '73000' },
                { name: 'พิกุลทอง', zip: '73000' }, { name: 'สามควายเผือก', zip: '73000' },
                { name: 'ทุ่งน้อย', zip: '73000' }, { name: 'หนองดินแดง', zip: '73000' },
                { name: 'วังตะกู', zip: '73000' }
            ]},
            { name: 'กำแพงแสน', subDistricts: [
                { name: 'กำแพงแสน', zip: '73140' }, { name: 'ทุ่งกระพังโหม', zip: '73140' },
                { name: 'รางพิกุล', zip: '73140' }, { name: 'หนองกระทุ่ม', zip: '73140' },
                { name: 'วังน้ำเขียว', zip: '73140' }, { name: 'ทุ่งลูกนก', zip: '73140' },
                { name: 'ดอนข่อย', zip: '73140' }, { name: 'สระสี่มุม', zip: '73140' },
                { name: 'ทุ่งขวาง', zip: '73140' }, { name: 'สระพัฒนา', zip: '73140' },
                { name: 'ห้วยขวาง', zip: '73140' }, { name: 'ทุ่งบัว', zip: '73140' },
                { name: 'ดอนรวก', zip: '73140' }, { name: 'ห้วยหมอนทอง', zip: '73140' },
                { name: 'ห้วยม่วง', zip: '73140' }
            ]},
            { name: 'นครชัยศรี', subDistricts: [
                { name: 'นครชัยศรี', zip: '73120' }, { name: 'บางกระเบา', zip: '73120' },
                { name: 'วัดแค', zip: '73120' }, { name: 'ท่าตำหนัก', zip: '73120' },
                { name: 'บางแก้ว', zip: '73120' }, { name: 'ท่ากระชับ', zip: '73120' },
                { name: 'ขุนแก้ว', zip: '73120' }, { name: 'ท่าพระยา', zip: '73120' },
                { name: 'พะเนียด', zip: '73120' }, { name: 'บางระกำ', zip: '73120' },
                { name: 'โคกพระเจดีย์', zip: '73120' }, { name: 'ศรีษะทอง', zip: '73120' },
                { name: 'แหลมบัว', zip: '73120' }, { name: 'ศรีมหาโพธิ์', zip: '73120' },
                { name: 'สัมปทวน', zip: '73120' }, { name: 'วัดสำโรง', zip: '73120' },
                { name: 'ดอนแฝก', zip: '73120' }, { name: 'ห้วยพลู', zip: '73120' },
                { name: 'วัดละมุด', zip: '73120' }, { name: 'บางพระ', zip: '73120' },
                { name: 'บางแก้วฟ้า', zip: '73120' }, { name: 'ลานตากฟ้า', zip: '73120' },
                { name: 'งิ้วราย', zip: '73120' }, { name: 'ไทยาวาส', zip: '73120' }
            ]},
            { name: 'ดอนตูม', subDistricts: [
                { name: 'สามง่าม', zip: '73150' }, { name: 'ห้วยพระ', zip: '73150' },
                { name: 'ลำเหย', zip: '73150' }, { name: 'ดอนพุทรา', zip: '73150' },
                { name: 'บ้านหลวง', zip: '73150' }, { name: 'ดอนรวก', zip: '73150' },
                { name: 'ห้วยด้วน', zip: '73150' }, { name: 'ลำลูกบัว', zip: '73150' }
            ]},
            { name: 'บางเลน', subDistricts: [
                { name: 'บางเลน', zip: '73130' }, { name: 'บางปลา', zip: '73130' },
                { name: 'บางหลวง', zip: '73190' }, { name: 'บางภาษี', zip: '73130' },
                { name: 'บางระกำ', zip: '73130' }, { name: 'บางไทรป่า', zip: '73130' },
                { name: 'หินมูล', zip: '73190' }, { name: 'ไทรงาม', zip: '73130' },
                { name: 'ดอนตูม', zip: '73130' }, { name: 'นิลเพชร', zip: '73130' },
                { name: 'บัวปากท่า', zip: '73130' }, { name: 'คลองนกกระทุง', zip: '73130' },
                { name: 'นราภิรมย์', zip: '73130' }, { name: 'ลำพญา', zip: '73130' },
                { name: 'ไผ่หูช้าง', zip: '73130' }
            ]},
            { name: 'สามพราน', subDistricts: [
                { name: 'ท่าข้าม', zip: '73110' }, { name: 'ทรงคนอง', zip: '73210' },
                { name: 'หอมเกร็ด', zip: '73110' }, { name: 'บางกระทึก', zip: '73210' },
                { name: 'บางเตย', zip: '73210' }, { name: 'สามพราน', zip: '73110' },
                { name: 'บางช้าง', zip: '73110' }, { name: 'คลองใหม่', zip: '73110' },
                { name: 'ตลาดจินดา', zip: '73110' }, { name: 'คลองจินดา', zip: '73110' },
                { name: 'ยายชา', zip: '73110' }, { name: 'บ้านใหม่', zip: '73110' },
                { name: 'อ้อมใหญ่', zip: '73160' }, { name: 'ไร่ขิง', zip: '73210' },
                { name: 'ท่าตลาด', zip: '73110' }, { name: 'กระทุ่มล้ม', zip: '73220' }
            ]},
            { name: 'พุทธมณฑล', subDistricts: [
                { name: 'ศาลายา', zip: '73170' }, { name: 'คลองโยง', zip: '73170' },
                { name: 'มหาสวัสดิ์', zip: '73170' }
            ]}
        ]
    },
    {
        name: 'สมุทรปราการ',
        districts: [
            { name: 'เมืองสมุทรปราการ', subDistricts: [
                { name: 'ปากน้ำ', zip: '10270' }, { name: 'สำโรงเหนือ', zip: '10270' },
                { name: 'บางเมือง', zip: '10270' }, { name: 'ท้ายบ้าน', zip: '10280' },
                { name: 'บางปูใหม่', zip: '10280' }, { name: 'แพรกษา', zip: '10280' },
                { name: 'บางโปรง', zip: '10270' }, { name: 'บางปู', zip: '10280' },
                { name: 'บางด้วน', zip: '10270' }, { name: 'บางเมืองใหม่', zip: '10270' },
                { name: 'เทพารักษ์', zip: '10270' }, { name: 'ท้ายบ้านใหม่', zip: '10280' },
                { name: 'แพรกษาใหม่', zip: '10280' }
            ]},
            { name: 'บางบ่อ', subDistricts: [
                { name: 'บางบ่อ', zip: '10560' }, { name: 'บ้านระกาศ', zip: '10560' },
                { name: 'บางพลีน้อย', zip: '10560' }, { name: 'บางเพรียง', zip: '10560' },
                { name: 'คลองด่าน', zip: '10550' }, { name: 'คลองสวน', zip: '10560' },
                { name: 'เปร็ง', zip: '10560' }, { name: 'คลองนิยมยาตรา', zip: '10560' }
            ]},
            { name: 'บางพลี', subDistricts: [
                { name: 'บางพลีใหญ่', zip: '10540' }, { name: 'บางแก้ว', zip: '10540' },
                { name: 'บางปลา', zip: '10540' }, { name: 'บางโฉลง', zip: '10540' },
                { name: 'ราชาเทวะ', zip: '10540' }, { name: 'หนองปรือ', zip: '10540' }
            ]},
            { name: 'พระประแดง', subDistricts: [
                { name: 'ตลาด', zip: '10130' }, { name: 'บางพึ่ง', zip: '10130' },
                { name: 'บางจาก', zip: '10130' }, { name: 'บางครุ', zip: '10130' },
                { name: 'บางหญ้าแพรก', zip: '10130' }, { name: 'บางหัวเสือ', zip: '10130' },
                { name: 'สำโรงใต้', zip: '10130' }, { name: 'บางยอ', zip: '10130' },
                { name: 'บางกะเจ้า', zip: '10130' }, { name: 'บางน้ำผึ้ง', zip: '10130' },
                { name: 'บางกระสอบ', zip: '10130' }, { name: 'บางกอบัว', zip: '10130' },
                { name: 'ทรงคนอง', zip: '10130' }, { name: 'สำโรง', zip: '10130' },
                { name: 'สำโรงกลาง', zip: '10130' }
            ]},
            { name: 'พระสมุทรเจดีย์', subDistricts: [
                { name: 'นาเกลือ', zip: '10290' }, { name: 'บ้านคลองสวน', zip: '10290' },
                { name: 'แหลมฟ้าผ่า', zip: '10290' }, { name: 'ปากคลองบางปลากด', zip: '10290' },
                { name: 'ในคลองบางปลากด', zip: '10290' }
            ]},
            { name: 'บางเสาธง', subDistricts: [
                { name: 'บางเสาธง', zip: '10570' }, { name: 'ศีรษะจรเข้น้อย', zip: '10570' },
                { name: 'ศีรษะจรเข้ใหญ่', zip: '10570' }
            ]}
        ]
    },
    {
        name: 'นนทบุรี',
        districts: [
            { name: 'เมืองนนทบุรี', subDistricts: [
                { name: 'สวนใหญ่', zip: '11000' }, { name: 'ตลาดขวัญ', zip: '11000' },
                { name: 'บางเขน', zip: '11000' }, { name: 'บางกระสอ', zip: '11000' },
                { name: 'ท่าทราย', zip: '11000' }, { name: 'บางไผ่', zip: '11000' },
                { name: 'บางศรีเมือง', zip: '11000' }, { name: 'บางกร่าง', zip: '11000' },
                { name: 'ไทรม้า', zip: '11000' }, { name: 'บางรักน้อย', zip: '11000' }
            ]},
            { name: 'บางกรวย', subDistricts: [
                { name: 'วัดชลอ', zip: '11130' }, { name: 'บางกรวย', zip: '11130' },
                { name: 'บางสีทอง', zip: '11130' }, { name: 'บางขนุน', zip: '11130' },
                { name: 'บางขุนกอง', zip: '11130' }, { name: 'บางคูเวียง', zip: '11130' },
                { name: 'มหาสวัสดิ์', zip: '11130' }, { name: 'ปลายบาง', zip: '11130' },
                { name: 'ศาลากลาง', zip: '11130' }
            ]},
            { name: 'บางใหญ่', subDistricts: [
                { name: 'บางใหญ่', zip: '11140' }, { name: 'บางแม่นาง', zip: '11140' },
                { name: 'บ้านใหม่', zip: '11140' }, { name: 'บางเลน', zip: '11140' },
                { name: 'เสาธงหิน', zip: '11140' }, { name: 'บางม่วง', zip: '11140' }
            ]},
            { name: 'บางบัวทอง', subDistricts: [
                { name: 'โสนลอย', zip: '11110' }, { name: 'บางบัวทอง', zip: '11110' },
                { name: 'บางรักใหญ่', zip: '11110' }, { name: 'บางคูรัด', zip: '11110' },
                { name: 'ละหาร', zip: '11110' }, { name: 'ลำโพ', zip: '11110' },
                { name: 'พิมลราช', zip: '11110' }, { name: 'บางรักพัฒนา', zip: '11110' }
            ]},
            { name: 'ไทรน้อย', subDistricts: [
                { name: 'ไทรน้อย', zip: '11150' }, { name: 'ราษฎร์นิยม', zip: '11150' },
                { name: 'หนองเพรางาย', zip: '11150' }, { name: 'ไทรใหญ่', zip: '11150' },
                { name: 'ขุนศรี', zip: '11150' }, { name: 'คลองขวาง', zip: '11150' },
                { name: 'ทวีวัฒนา', zip: '11150' }
            ]},
            { name: 'ปากเกร็ด', subDistricts: [
                { name: 'ปากเกร็ด', zip: '11120' }, { name: 'บางตลาด', zip: '11120' },
                { name: 'บ้านใหม่', zip: '11120' }, { name: 'บางพูด', zip: '11120' },
                { name: 'บางตะไนย์', zip: '11120' }, { name: 'คลองพระอุดม', zip: '11120' },
                { name: 'ท่าอิฐ', zip: '11120' }, { name: 'เกาะเกร็ด', zip: '11120' },
                { name: 'อ้อมเกร็ด', zip: '11120' }, { name: 'คลองข่อย', zip: '11120' },
                { name: 'บางพลับ', zip: '11120' }, { name: 'คลองเกลือ', zip: '11120' }
            ]}
        ]
    },
    { name: 'กระบี่', districts: [{ name: 'เมืองกระบี่', subDistricts: [{ name: 'ปากน้ำ', zip: '81000' }, { name: 'กระบี่ใหญ่', zip: '81000' }, { name: 'กระบี่น้อย', zip: '81000' }] }] },
    { name: 'กาญจนบุรี', districts: [{ name: 'เมืองกาญจนบุรี', subDistricts: [{ name: 'บ้านเหนือ', zip: '71000' }, { name: 'บ้านใต้', zip: '71000' }, { name: 'ปากแพรก', zip: '71000' }] }] },
    { name: 'กาฬสินธุ์', districts: [{ name: 'เมืองกาฬสินธุ์', subDistricts: [{ name: 'กาฬสินธุ์', zip: '46000' }] }] },
    { name: 'กำแพงเพชร', districts: [{ name: 'เมืองกำแพงเพชร', subDistricts: [{ name: 'ในเมือง', zip: '62000' }] }] },
    { name: 'ขอนแก่น', districts: [{ name: 'เมืองขอนแก่น', subDistricts: [{ name: 'ในเมือง', zip: '40000' }, { name: 'สำราญ', zip: '40000' }, { name: 'บ้านทุ่ม', zip: '40000' }] }] },
    { name: 'จันทบุรี', districts: [{ name: 'เมืองจันทบุรี', subDistricts: [{ name: 'ตลาด', zip: '22000' }, { name: 'วัดใหม่', zip: '22000' }] }] },
    { name: 'ฉะเชิงเทรา', districts: [{ name: 'เมืองฉะเชิงเทรา', subDistricts: [{ name: 'หน้าเมือง', zip: '24000' }] }] },
    { name: 'ชัยนาท', districts: [{ name: 'เมืองชัยนาท', subDistricts: [{ name: 'ในเมือง', zip: '17000' }] }] },
    { name: 'ชัยภูมิ', districts: [{ name: 'เมืองชัยภูมิ', subDistricts: [{ name: 'ในเมือง', zip: '36000' }] }] },
    { name: 'ชุมพร', districts: [{ name: 'เมืองชุมพร', subDistricts: [{ name: 'ท่าตะเภา', zip: '86000' }] }] },
    { name: 'เชียงราย', districts: [{ name: 'เมืองเชียงราย', subDistricts: [{ name: 'เวียง', zip: '57000' }, { name: 'รอบเวียง', zip: '57000' }] }] },
    { name: 'เชียงใหม่', districts: [{ name: 'เมืองเชียงใหม่', subDistricts: [{ name: 'ศรีภูมิ', zip: '50200' }, { name: 'พระสิงห์', zip: '50200' }, { name: 'หายยา', zip: '50100' }, { name: 'ช้างม่อย', zip: '50300' }, { name: 'ช้างคลาน', zip: '50100' }] }] },
    { name: 'ตรัง', districts: [{ name: 'เมืองตรัง', subDistricts: [{ name: 'ทับเที่ยง', zip: '92000' }] }] },
    { name: 'ตราด', districts: [{ name: 'เมืองตราด', subDistricts: [{ name: 'บางพระ', zip: '23000' }] }] },
    { name: 'ตาก', districts: [{ name: 'เมืองตาก', subDistricts: [{ name: 'ระแหง', zip: '63000' }] }] },
    { name: 'นครนายก', districts: [{ name: 'เมืองนครนายก', subDistricts: [{ name: 'นครนายก', zip: '26000' }] }] },
    { name: 'นครพนม', districts: [{ name: 'เมืองนครพนม', subDistricts: [{ name: 'ในเมือง', zip: '48000' }] }] },
    { name: 'นครราชสีมา', districts: [{ name: 'เมืองนครราชสีมา', subDistricts: [{ name: 'ในเมือง', zip: '30000' }, { name: 'โพธิ์กลาง', zip: '30000' }, { name: 'หนองจะบก', zip: '30000' }] }] },
    { name: 'นครศรีธรรมราช', districts: [{ name: 'เมืองนครศรีธรรมราช', subDistricts: [{ name: 'ในเมือง', zip: '80000' }, { name: 'ท่าวัง', zip: '80000' }] }] },
    { name: 'นครสวรรค์', districts: [{ name: 'เมืองนครสวรรค์', subDistricts: [{ name: 'ปากน้ำโพ', zip: '60000' }, { name: 'กลางแดด', zip: '60000' }] }] },
    { name: 'นราธิวาส', districts: [{ name: 'เมืองนราธิวาส', subDistricts: [{ name: 'บางนาค', zip: '96000' }] }] },
    { name: 'น่าน', districts: [{ name: 'เมืองน่าน', subDistricts: [{ name: 'ในเวียง', zip: '55000' }] }] },
    { name: 'บึงกาฬ', districts: [{ name: 'เมืองบึงกาฬ', subDistricts: [{ name: 'บึงกาฬ', zip: '38000' }] }] },
    { name: 'บุรีรัมย์', districts: [{ name: 'เมืองบุรีรัมย์', subDistricts: [{ name: 'ในเมือง', zip: '31000' }] }] },
    { name: 'ปทุมธานี', districts: [
        { name: 'เมืองปทุมธานี', subDistricts: [{ name: 'บางปรอก', zip: '12000' }, { name: 'บ้านใหม่', zip: '12000' }, { name: 'บ้านกลาง', zip: '12000' }] },
        { name: 'คลองหลวง', subDistricts: [{ name: 'คลองหนึ่ง', zip: '12120' }, { name: 'คลองสอง', zip: '12120' }, { name: 'คลองสาม', zip: '12120' }, { name: 'คลองสี่', zip: '12120' }] },
        { name: 'ธัญบุรี', subDistricts: [{ name: 'ประชาธิปัตย์', zip: '12130' }, { name: 'บึงยี่โถ', zip: '12130' }, { name: 'รังสิต', zip: '12110' }] },
        { name: 'ลำลูกกา', subDistricts: [{ name: 'ลำลูกกา', zip: '12150' }, { name: 'บึงคำพร้อย', zip: '12150' }] },
        { name: 'หนองเสือ', subDistricts: [{ name: 'บึงบา', zip: '12170' }] },
        { name: 'ลาดหลุมแก้ว', subDistricts: [{ name: 'ระแหง', zip: '12140' }, { name: 'คูคต', zip: '12140' }] },
        { name: 'สามโคก', subDistricts: [{ name: 'สามโคก', zip: '12160' }] }
    ]},
    { name: 'ประจวบคีรีขันธ์', districts: [] }, // Already defined above — will be filtered out
    { name: 'ปราจีนบุรี', districts: [{ name: 'เมืองปราจีนบุรี', subDistricts: [{ name: 'หน้าเมือง', zip: '25000' }] }] },
    { name: 'ปัตตานี', districts: [{ name: 'เมืองปัตตานี', subDistricts: [{ name: 'สะบารัง', zip: '94000' }] }] },
    { name: 'พระนครศรีอยุธยา', districts: [
        { name: 'พระนครศรีอยุธยา', subDistricts: [{ name: 'ประตูชัย', zip: '13000' }, { name: 'กะมัง', zip: '13000' }, { name: 'หอรัตนไชย', zip: '13000' }] },
        { name: 'บางปะอิน', subDistricts: [{ name: 'บ้านเลน', zip: '13160' }] }
    ]},
    { name: 'พะเยา', districts: [{ name: 'เมืองพะเยา', subDistricts: [{ name: 'เวียง', zip: '56000' }] }] },
    { name: 'พังงา', districts: [{ name: 'เมืองพังงา', subDistricts: [{ name: 'ท้ายช้าง', zip: '82000' }] }] },
    { name: 'พัทลุง', districts: [{ name: 'เมืองพัทลุง', subDistricts: [{ name: 'คูหาสวรรค์', zip: '93000' }] }] },
    { name: 'พิจิตร', districts: [{ name: 'เมืองพิจิตร', subDistricts: [{ name: 'ในเมือง', zip: '66000' }] }] },
    { name: 'พิษณุโลก', districts: [{ name: 'เมืองพิษณุโลก', subDistricts: [{ name: 'ในเมือง', zip: '65000' }] }] },
    { name: 'ภูเก็ต', districts: [{ name: 'เมืองภูเก็ต', subDistricts: [{ name: 'ตลาดใหญ่', zip: '83000' }, { name: 'ตลาดเหนือ', zip: '83000' }, { name: 'เกาะแก้ว', zip: '83000' }, { name: 'รัษฎา', zip: '83000' }, { name: 'วิชิต', zip: '83000' }] }] },
    { name: 'มหาสารคาม', districts: [{ name: 'เมืองมหาสารคาม', subDistricts: [{ name: 'ตลาด', zip: '44000' }] }] },
    { name: 'มุกดาหาร', districts: [{ name: 'เมืองมุกดาหาร', subDistricts: [{ name: 'มุกดาหาร', zip: '49000' }] }] },
    { name: 'แม่ฮ่องสอน', districts: [{ name: 'เมืองแม่ฮ่องสอน', subDistricts: [{ name: 'จองคำ', zip: '58000' }] }] },
    { name: 'ยโสธร', districts: [{ name: 'เมืองยโสธร', subDistricts: [{ name: 'ในเมือง', zip: '35000' }] }] },
    { name: 'ยะลา', districts: [{ name: 'เมืองยะลา', subDistricts: [{ name: 'สะเตง', zip: '95000' }] }] },
    { name: 'ร้อยเอ็ด', districts: [{ name: 'เมืองร้อยเอ็ด', subDistricts: [{ name: 'ในเมือง', zip: '45000' }] }] },
    { name: 'ระนอง', districts: [{ name: 'เมืองระนอง', subDistricts: [{ name: 'เขานิเวศน์', zip: '85000' }] }] },
    { name: 'ระยอง', districts: [{ name: 'เมืองระยอง', subDistricts: [{ name: 'ท่าประดู่', zip: '21000' }, { name: 'เชิงเนิน', zip: '21000' }] }] },
    { name: 'ราชบุรี', districts: [{ name: 'เมืองราชบุรี', subDistricts: [{ name: 'หน้าเมือง', zip: '70000' }, { name: 'เจดีย์หัก', zip: '70000' }] }] },
    { name: 'ลพบุรี', districts: [{ name: 'เมืองลพบุรี', subDistricts: [{ name: 'ทะเลชุบศร', zip: '15000' }] }] },
    { name: 'ลำปาง', districts: [{ name: 'เมืองลำปาง', subDistricts: [{ name: 'เวียงเหนือ', zip: '52000' }, { name: 'หัวเวียง', zip: '52000' }] }] },
    { name: 'ลำพูน', districts: [{ name: 'เมืองลำพูน', subDistricts: [{ name: 'ในเมือง', zip: '51000' }] }] },
    { name: 'เลย', districts: [{ name: 'เมืองเลย', subDistricts: [{ name: 'กุดป่อง', zip: '42000' }] }] },
    { name: 'ศรีสะเกษ', districts: [{ name: 'เมืองศรีสะเกษ', subDistricts: [{ name: 'เมืองเหนือ', zip: '33000' }] }] },
    { name: 'สกลนคร', districts: [{ name: 'เมืองสกลนคร', subDistricts: [{ name: 'ธาตุเชิงชุม', zip: '47000' }] }] },
    { name: 'สงขลา', districts: [{ name: 'เมืองสงขลา', subDistricts: [{ name: 'บ่อยาง', zip: '90000' }] }, { name: 'หาดใหญ่', subDistricts: [{ name: 'หาดใหญ่', zip: '90110' }, { name: 'คอหงส์', zip: '90110' }] }] },
    { name: 'สตูล', districts: [{ name: 'เมืองสตูล', subDistricts: [{ name: 'พิมาน', zip: '91000' }] }] },
    { name: 'สมุทรสงคราม', districts: [{ name: 'เมืองสมุทรสงคราม', subDistricts: [{ name: 'แม่กลอง', zip: '75000' }, { name: 'บางแก้ว', zip: '75000' }] }] },
    { name: 'สมุทรสาคร', districts: [{ name: 'เมืองสมุทรสาคร', subDistricts: [{ name: 'มหาชัย', zip: '74000' }, { name: 'ท่าฉลอม', zip: '74000' }] }, { name: 'กระทุ่มแบน', subDistricts: [{ name: 'ตลาดกระทุ่มแบน', zip: '74110' }] }] },
    { name: 'สระแก้ว', districts: [{ name: 'เมืองสระแก้ว', subDistricts: [{ name: 'สระแก้ว', zip: '27000' }] }] },
    { name: 'สระบุรี', districts: [{ name: 'เมืองสระบุรี', subDistricts: [{ name: 'ปากเพรียว', zip: '18000' }] }] },
    { name: 'สิงห์บุรี', districts: [{ name: 'เมืองสิงห์บุรี', subDistricts: [{ name: 'บางมัญ', zip: '16000' }] }] },
    { name: 'สุโขทัย', districts: [{ name: 'เมืองสุโขทัย', subDistricts: [{ name: 'ธานี', zip: '64000' }] }] },
    { name: 'สุพรรณบุรี', districts: [{ name: 'เมืองสุพรรณบุรี', subDistricts: [{ name: 'ท่าพี่เลี้ยง', zip: '72000' }] }] },
    { name: 'สุราษฎร์ธานี', districts: [{ name: 'เมืองสุราษฎร์ธานี', subDistricts: [{ name: 'ตลาด', zip: '84000' }, { name: 'มะขามเตี้ย', zip: '84000' }] }, { name: 'เกาะสมุย', subDistricts: [{ name: 'อ่างทอง', zip: '84140' }, { name: 'ลิปะน้อย', zip: '84140' }] }] },
    { name: 'สุรินทร์', districts: [{ name: 'เมืองสุรินทร์', subDistricts: [{ name: 'ในเมือง', zip: '32000' }] }] },
    { name: 'หนองคาย', districts: [{ name: 'เมืองหนองคาย', subDistricts: [{ name: 'ในเมือง', zip: '43000' }] }] },
    { name: 'หนองบัวลำภู', districts: [{ name: 'เมืองหนองบัวลำภู', subDistricts: [{ name: 'หนองบัว', zip: '39000' }] }] },
    { name: 'อ่างทอง', districts: [{ name: 'เมืองอ่างทอง', subDistricts: [{ name: 'ตลาดหลวง', zip: '14000' }] }] },
    { name: 'อุดรธานี', districts: [{ name: 'เมืองอุดรธานี', subDistricts: [{ name: 'หมากแข้ง', zip: '41000' }, { name: 'นิคมสงเคราะห์', zip: '41000' }] }] },
    { name: 'อุตรดิตถ์', districts: [{ name: 'เมืองอุตรดิตถ์', subDistricts: [{ name: 'ท่าอิฐ', zip: '53000' }] }] },
    { name: 'อุทัยธานี', districts: [{ name: 'เมืองอุทัยธานี', subDistricts: [{ name: 'อุทัยใหม่', zip: '61000' }] }] },
    { name: 'อุบลราชธานี', districts: [{ name: 'เมืองอุบลราชธานี', subDistricts: [{ name: 'ในเมือง', zip: '34000' }, { name: 'หัวเรือ', zip: '34000' }] }] },
    { name: 'อำนาจเจริญ', districts: [{ name: 'เมืองอำนาจเจริญ', subDistricts: [{ name: 'บุ่ง', zip: '37000' }] }] }
];

// Remove duplicate ประจวบคีรีขันธ์ (the placeholder one with empty districts)
const THAI_ADDRESSES = THAI_ADDRESS_DATA.filter(p => !(p.name === 'ประจวบคีรีขันธ์' && p.districts.length === 0));

// Sort provinces alphabetically in Thai
THAI_ADDRESSES.sort((a, b) => a.name.localeCompare(b.name, 'th'));

/**
 * In-Zone sub-districts for Hua Hin School
 */
const IN_ZONE_SUB_DISTRICTS = ['หัวหิน', 'หินเหล็กไฟ', 'ทับใต้', 'หนองแก'];
const IN_ZONE_DISTRICT = 'หัวหิน';
const IN_ZONE_PROVINCE = 'ประจวบคีรีขันธ์';

/**
 * Get districts for a given province name
 */
function getDistricts(provinceName) {
    const province = THAI_ADDRESSES.find(p => p.name === provinceName);
    return province ? province.districts : [];
}

/**
 * Get sub-districts for a given province and district name
 */
function getSubDistricts(provinceName, districtName) {
    const districts = getDistricts(provinceName);
    const district = districts.find(d => d.name === districtName);
    return district ? district.subDistricts : [];
}

/**
 * Get postal code for a specific sub-district
 */
function getPostalCode(provinceName, districtName, subDistrictName) {
    const subDistricts = getSubDistricts(provinceName, districtName);
    const subDistrict = subDistricts.find(s => s.name === subDistrictName);
    return subDistrict ? subDistrict.zip : '';
}

/**
 * Determine admission type based on address and move-in date
 * Returns 'ในเขตบริการ' or 'นอกเขตบริการ'
 */
function determineAdmissionType(province, district, subDistrict, moveInDate) {
    // Must be in the correct province and district
    if (province !== IN_ZONE_PROVINCE || district !== IN_ZONE_DISTRICT) {
        return 'นอกเขตบริการ';
    }

    // Must be in one of the in-zone sub-districts
    if (!IN_ZONE_SUB_DISTRICTS.includes(subDistrict)) {
        return 'นอกเขตบริการ';
    }

    // Must have a move-in date
    if (!moveInDate) {
        return 'นอกเขตบริการ';
    }

    // Duration from move-in date to today must be STRICTLY > 2 years
    const moveIn = new Date(moveInDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const twoYearsAfter = new Date(moveIn);
    twoYearsAfter.setFullYear(twoYearsAfter.getFullYear() + 2);

    if (today > twoYearsAfter) {
        return 'ในเขตบริการ';
    }

    return 'นอกเขตบริการ';
}
