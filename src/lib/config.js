export const graduationConfig = {
    year: "2027",
    graduateFullName: "Phạm Trọng Nguyên",
    university: "Trường Đại học Công nghệ Kỹ thuật TPHCM",
    universityLine1: "Trường Đại học",
    universityLine2: "Công nghệ Kỹ thuật TPHCM",
    fallbackGuestName: "Anh chị em bạn dì",

    ceremonyDetails: [
        {
            id: "time",
            label: "Thời gian",
            value: "16h - 17h",
            note: "Thứ Bảy, 09/01/2027",
        },
        {
            id: "location",
            label: "Địa điểm",
            value: "Trường Đại học Công\u00A0nghệ Kỹ thuật TPHCM",
            note: "Hội trường A",
        },
        {
            id: "address",
            label: "Địa chỉ",
            value: "01 Võ Văn Ngân",
            note: "P. Thủ Đức, TP. Hồ Chí Minh",
            link: {
                href: "https://maps.app.goo.gl/Y2nX29jbUHdNMDEX7",
                label: "Xem trên Google Maps",
            },
        },
    ],

    calendarEvent: {
        title: "Phạm Trọng Nguyên tốt nghiệp",
        startUtc: "20270109T090000Z", // 16:00 ICT (UTC+7) on 09/01/2027
        endUtc: "20270109T100000Z", // 17:00 ICT (UTC+7) on 09/01/2027
        timezone: "Asia/Ho_Chi_Minh",
        location: "Trường Đại học Công nghệ Kỹ thuật TPHCM, 01 Võ Văn Ngân, P. Thủ Đức, TP. Hồ Chí Minh",
        description: "Hội trường A, Trường Đại học Công nghệ Kỹ thuật TPHCM",
        mapsUrl: "https://maps.app.goo.gl/Y2nX29jbUHdNMDEX7",
        fileName: "bin-tot-nghiep.ics",
    },
};
