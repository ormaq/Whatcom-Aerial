// data.js

const seriesData = [
    {
        year: 1933,
        name: "Wallace Aerial Surveys",
        flightID: "? / Nooksack River",
        exactDate: "1933-?",
        company: "Wallace Aerial Surveys",
        color: "Black & White",
        notes: "Earliest known wide aerial coverage of whatcom. I dont entirely know if/where this exists. \n It was mentioned in a paper linked below, incorrectly named as Wallace Aerial Photography. This may be from 1938? See my 1938 entry.",
        papersUsed: ["https://salmonwria1.org/sites/default/files/2019-09/part%201-Collins_Sheikh%202004%20Part%201_1.pdf"]
    },
    {
        year: 1938,
        name: "Nooksack river Wallace Aerial Surveys",
        flightID: "Nooksack River",
        exactDate: "1938-10-19",
        company: "Wallace Aerial Surveys",
        color: "Black & White",
        dataLocation: "WWU / Center for Pacific Northwest Studies",
        flightPathLink: "1938.jpg",
        notes: "1938 photos taken by wallace aerial surveys. Original negatives held by WWU/Cfpns. Seems that it was a offshoot from Eastern Washington National Guard, see flickr album below. Also note that WSU holds newspaper clips of news around their activitys. ",
        papersUsed: ["https://www.flickr.com/photos/washingtonguard/54072196753/in/photostream/"]
    },
    {
        year: 1938,
        name: "? US Army Corps of Engineers?",
        flightID: "?",
        exactDate: "1938-?",
        company: "?",
        color: "?",
        dataLocation: "US Army Corps of Engineers Seattle District",
        flightPathLink: "",
        notes: "No idea, My guess is that this is the Wallace photos?",
        papersUsed: ["https://salmonwria1.org/sites/default/files/2019-09/part%201-Collins_Sheikh%202004%20Part%201_1.pdf"]
    },
    {
        year: 1941,
        name: "S0000",
        flightID: "S0000",
        exactDate: "1941-06-27",
        company: "Aero Service",
        color: "Black & White",
        dataLocation: "EarthExplorer / National Archives II",
        flightPathLink: "EarthExplorer has all frames",
        notes: "Only bottom half of Whatcom. You can view on EarthExplorer and view in person at National Archives II.",
        papersUsed: ["https://earthexplorer.usgs.gov/"]
    },
    {
        year: 1940,
        name: "Various U.S. Air Force",
        flightID: "Various",
        exactDate: "Various",
        company: "U.S. Air Force",
        color: "Various",
        dataLocation: "National Archives II, College Park Maryland",
        flightPathLink: "https://catalog.archives.gov/id/34504969",
        notes: "Only place this data exists. !!! MANY SERIES OVER MANY DATES 1940-1962 !!! Idea is, 1. find the page with the printed map. 2. find your area and easist put a piece of tape on your monitor circling the area. Then without moving your webpage around seach all ~70 sheets to see if you have a hit(Click to a page, and see if your tape mark overlaps with your flight path). Then Search the 373 can locator (Email Nara for a copy) to find the image can( Note if it says Lenexa you have to order it. This can take a week and you need a researcher id to order one). I went in person and was able to view only 1 out of the 2 series that hit my target. If I were to do it again I would likely use one of the hire a researches. I went with Dirk who owns NaraExpert.com as after talking with him in person he seemed geniune and quick to contact me back.",
        papersUsed: [""]
    },
    {
        year: 1943,
        name: "US Department of the Interior",
        flightID: "L1 - L8",
        exactDate: "1943-07-09",
        company: "US Department of the Interior",
        color: "Black & White",
        dataLocation: "WWU-Center for Pacific Northwest Studies   /   Whatcom Conservation District (read below) / National Archives II",
        flightPathLink: "1943.png",
        notes: "First real wide coverage of Whatcom. WWU has high quality copys but they are not the originals. Whatcomcd has an online viewer that has them as well, these are a different copy compared to WWU, slightly less crop, but medium quality. ",
        papersUsed: [""]
    },
    {
        year: 1944,
        name: "US Army Corps of Engineers / NW Sector Map",
        flightID: "Map",
        exactDate: "1944",
        company: "US Department of the Interior",
        color: "Black & White",
        dataLocation: "University of Washington   WWU-Center for Pacific Northwest Studies",
        flightPathLink: "https://wagda.lib.washington.edu/Aerials/pdf/1944Army1.pdf",
        notes: "Map style photos. Note this is the exact same photo from the 1943 project, just in map form and with text labels. low quality",
        papersUsed: [""]
    },
    {
        year: 1947,
        name: "CJ000",
        flightID: "CJ000",
        exactDate: "1947-09-01",
        company: "Aero Service",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer has all frames",
        notes: "Only Mountains. You can view on EarthExplorer ",
        papersUsed: ["https://earthexplorer.usgs.gov/"]
    },
    {
        year: 1947,
        name: "BBK",
        flightID: "BBK BBK-1B to BBK-6B",
        exactDate: "1947-06-30",
        company: "C.S. Robinson Aerial Surveys",
        color: "Black & White",
        dataLocation: "National Archives II  / WWU-Center for Pacific Northwest Studies",
        flightPathLink: "https://catalog.archives.gov/search?levelOfDescription=item&page=1&q=Index%20to%20Aerial%20Photography%20of%20Whatcom%20County",
        notes: "Good photos, flow for USDA originaly but transfered to National Archives II.",
        papersUsed: [""]
    },
    {
        year: 1950,
        name: "F Survey",
        flightID: "f - 15",
        exactDate: "1950-05-11",
        company: "Pacific Aerial Surveys",
        color: "Black & White",
        dataLocation: "nv5 / Whatcom Public Works",
        flightPathLink: "",
        notes: "A good collection of images held by nv5. Contact nv5's Alaska office for images.",
        papersUsed: [""]
    },
    {
        year: 1951,
        name: "QA000",
        flightID: "QA000",
        exactDate: "1951-08-01",
        company: "Mark Hurd Aerial Surveys",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer has all frames",
        notes: "Various/ Belingham. You can view on EarthExplorer ",
        papersUsed: ["https://earthexplorer.usgs.gov/"]
    },
    {
        year: 1955,
        name: "BBK (FSA)",
        flightID: "BBK 1p  -  BBK 3p",
        exactDate: "1955-08-06",
        company: "Aero Service Corp",
        color: "Black & White",
        dataLocation: "USDA  / WWU-Center for Pacific Northwest Studies ",
        flightPathLink: "1955.jpg",
        notes: "High quality images. The Originals are stored by USDA, and you can order them for a quite reasonable price.",
        papersUsed: [""]
    },
    {
        year: 1956,
        name: "EBK",
        flightID: "EBK",
        exactDate: "1955-08/09",
        company: "USDA / USFS ?",
        color: "Black & White",
        dataLocation: "University of Washington  / WWU-Center for Pacific Northwest Studies ",
        flightPathLink: "https://wagda.lib.washington.edu/Aerials/pdf/EBK.pdf",
        notes: "UW seems to only have partial images",
        papersUsed: [""]
    },
    {
        year: 1956,
        name: "A-22",
        flightID: "A-22",
        exactDate: "1955-10-06",
        company: "Wa.dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "Flown for the Wa Department of Travel. Now held by DNR",
        papersUsed: [""]
    },
    {
        year: 1961,
        name: "KeyHole",
        flightID: "KH1 - KH9",
        exactDate: "1961-1984",
        company: "CIA",
        color: "Black & White",
        dataLocation: "National Archives II / EarthExplorer ",
        flightPathLink: "",
        notes: "1961-1984 All data is on EarthExplorer with ability to order. If viewing in person at Archives you have to pull flight data and other stuff such as mission number which is tricky. You can somewhat cross referance EarthExplorer data.",
        papersUsed: [""]
    },
    {
        year: 1961,
        name: "F",
        flightID: "F19 - F37",
        exactDate: "1961-07-12",
        company: "Department of Natural Resources",
        color: "Black & White",
        dataLocation: "NV5 /  Partial WhatcomCD / Whatcom Public Works",
        flightPathLink: "1961.jpg",
        notes: "WhatcomCD has most images scanned online in low quality. The public works has access to high quality prints. The originals are held by nv5",
        papersUsed: [""]
    },
    {
        year: 1962,
        name: "A-99",
        flightID: "A-99",
        exactDate: "1962?",
        company: "Wa-Department of Transportation",
        color: "?",
        dataLocation: "? / Wa DNR?",
        flightPathLink: "",
        notes: "Likely only highway 99? would now be held by DNR",
        papersUsed: [""]
    },
    {
        year: 1962,
        name: "SL-BEL",
        flightID: "SL-BEL",
        exactDate: "1962-03-13",
        company: "Wa-Department of Transportation",
        color: "Black & White",
        dataLocation: "UW / Wa DNR?",
        flightPathLink: "",
        notes: "I5 planning photos",
        papersUsed: [""]
    },
    {
        year: 1964,
        name: "EMM",
        flightID: "EMM_Baker",
        exactDate: "1964-07-12",
        company: "USGS / USFS",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "https://wagda.lib.washington.edu/Aerials/pdf/EMM_Baker1.pdf",
        notes: "Mt Baker Photos",
        papersUsed: [""]
    },
    {
        year: 1964,
        name: "nv5-64",
        flightID: "nv5-64",
        exactDate: "1964",
        company: "nv5",
        color: "Very Likely Black & White",
        dataLocation: "nv5",
        flightPathLink: "",
        notes: "Photo series held by nv5 covering many parts of Whatcom",
        papersUsed: [""]
    },
    {
        year: 1965,
        name: "WF / WFPA-65",
        flightID: "WF / WFPA",
        exactDate: "1965-07-01",
        company: "Pacific Aerial Surveys",
        color: "Black & White",
        dataLocation: "UW / DNR",
        flightPathLink: "https://wagda.lib.washington.edu/Aerials/pdf/WF1.pdf",
        notes: "Photo series is wide ranging with ok quality. On back of photo it says Carto photo corp?",
        papersUsed: [""]
    },
    {
        year: 1966,
        name: "BBK",
        flightID: "BBK-1GG / BBK-3GG",
        exactDate: "1966-06-07",
        company: "Pacific Aerial Surveys",
        color: "Black & White",
        dataLocation: "USDA / WWU-Center for Pacific Northwest Studies",
        flightPathLink: "1966.jpg",
        notes: "Good quality photo, original held by USDA",
        papersUsed: [""]
    },
    {
        year: 1966,
        name: "I5-66",
        flightID: "I5-66",
        exactDate: "1966-07-28",
        company: "Wa.Dot",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "First of the I5 series. They follow I5 but can be pretty wide ranging so may include things nearby.",
        papersUsed: [""]
    },
    {
        year: 1967,
        name: "NAG67",
        flightID: "NAG67",
        exactDate: "1967-09-21",
        company: "H. Dell Foster Company?",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "Mostly Mt. Baker coverage",
        papersUsed: [""]
    },
    {
        year: 1968,
        name: "VCBA0",
        flightID: "VCBA0",
        exactDate: "1968-09-02",
        company: "Western Aerial Contractors",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1968,
        name: "VCBB0",
        flightID: "VCBB0",
        exactDate: "1968-09-02",
        company: "Western Aerial Contractors",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1968,
        name: "GS-VCAG",
        flightID: "GS-VCAG",
        exactDate: "1968-09-24",
        company: "US Geological Survey",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1968,
        name: "B-FERN-68",
        flightID: "B-FERN-68",
        exactDate: "1968-11-6",
        company: "Wa-Department of Transportation",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "https://wagda.lib.washington.edu/Aerials/pdf/B-FERN-68.pdf",
        notes: "Bellingham to ferndale",
        papersUsed: [""]
    },
    {
        year: 1969,
        name: "Walker & Associates 69",
        flightID: "?",
        exactDate: "1969-03-24",
        company: "nv5",
        color: "Black & White",
        dataLocation: "nv5",
        flightPathLink: "",
        notes: "Good photos.",
        papersUsed: [""]
    },
    {
        year: 1969,
        name: "I5-69",
        flightID: "I5 3703",
        exactDate: "1969-12-01",
        company: "Wa.Dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1970,
        name: "NW-69",
        flightID: "NW-69",
        exactDate: "1969-1970",
        company: "Department of natural resources / W.A.C",
        color: "Black & White",
        dataLocation: "WWU-Center for Pacific Northwest Studies / DNR ",
        flightPathLink: "1969.png",
        notes: "First in the nw series by the dnr. Kinda odd but nw69 is the only one to be labled 69, but be taken in 1970.",
        papersUsed: [""]
    },
    {
        year: 1970,
        name: "NAG70",
        flightID: "NAG70",
        exactDate: "1970-09-29",
        company: "H. Dell Foster Company?",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "Mt Baker",
        papersUsed: [""]
    },
    {
        year: 1970,
        name: "CON-VIC",
        flightID: "CON-VIC",
        exactDate: "1970-07-15",
        company: "Wa-Department of Transportation",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1970,
        name: "BUR-BEL",
        flightID: "BUR-BEL",
        exactDate: "1970-10-13",
        company: "Wa-Department of Transportation",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1970,
        name: "BF-70",
        flightID: "BF-70",
        exactDate: "1970-05-24",
        company: "Wa-Department of Transportation",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1971,
        name: "NW-H-71",
        flightID: "NW-H-71",
        exactDate: "1971",
        company: "DNR / WAC",
        color: "Black & White",
        dataLocation: "Dnr / WWU-Center for Pacific Northwest Studies ",
        flightPathLink: "",
        notes: "I think this may be a map style collection for prior taken photos.",
        papersUsed: [""]
    },
    {
        year: 1972,
        name: "VDAC0 / VDAF0",
        flightID: "VDAC0 / VDAF0",
        exactDate: "1972-05-04",
        company: "Western Aerial Contractors",
        color: "Black & White",
        dataLocation: "EarthExplorer ",
        flightPathLink: "EarthExplorer",
        notes: "Great photos, high quality on order or download.",
        papersUsed: [""]
    },
    {
        year: 1972,
        name: "72000",
        flightID: "72000",
        exactDate: "1972-08-10",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer ",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1972,
        name: "21200",
        flightID: "21200",
        exactDate: "1972-09-04",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer ",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1972,
        name: "EXQ",
        flightID: "EXQ",
        exactDate: "1972?",
        company: "Forest Service / Department of Argiculture",
        color: "Color",
        dataLocation: "UW ",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1972,
        name: "I5-72",
        flightID: "I5-72",
        exactDate: "1972-08-29",
        company: "Wa.dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1973,
        name: "73000",
        flightID: "73000",
        exactDate: "1973-07-12",
        company: "Nasa",
        color: "Infrared",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "Mt Baker",
        papersUsed: [""]
    },
    {
        year: 1973,
        name: "USDA 53007",
        flightID: "USDA 53007",
        exactDate: "1973-07/08",
        company: "USDA",
        color: "Black & White",
        dataLocation: "UW",
        flightPathLink: "",
        notes: "Mt Baker",
        papersUsed: [""]
    },
    {
        year: 1974,
        name: "28300",
        flightID: "28300",
        exactDate: "1974-07-13",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1974,
        name: "VDPH0",
        flightID: "VDPH0",
        exactDate: "1974-08-30",
        company: "Mark Hurd Aerial Survey",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1974,
        name: "Wa Ortho Maps",
        flightID: "Map",
        exactDate: "1974-07-26",
        company: "Mark Hurd Aerial Survey",
        color: "Black & White",
        dataLocation: "WWU-Center for Pacific Northwest Studies",
        flightPathLink: "",
        notes: "Notes on the map say, (Compiled by resource Inventory Section from source map material from usgs. Original Photography by Mark Hurd Aerial Surveys, Inc. 8 & 1/4f Negative (NW-H-74) Owned by Department of Natural Resources. Orthonegative and mosaic by Teledyne",
        papersUsed: [""]
    },
    {
        year: 1974,
        name: "NW-H-74",
        flightID: "NW-H-74",
        exactDate: "1974-07-26",
        company: "Mark Hurd Aerial Survey",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "Photos Exist at DNR. Linked paper refs this",
        papersUsed: ["https://open.library.ubc.ca/media/download/pdf/831/1.0302653/2"]
    },
    {
        year: 1975,
        name: "29500",
        flightID: "29500",
        exactDate: "1975-04-01",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1975,
        name: "F-75",
        flightID: "F-75 30-46?",
        exactDate: "1975-07-05",
        company: "Likely WAC",
        color: "Black & White",
        dataLocation: "Whatcom Public works, Partial WhatcomCD",
        flightPathLink: "",
        notes: "Partial data at Whatcomcd online. Whatcom public works has good quality prints. The images from CD are camera # 74 and jf 395. Both of which are under the usgs camera report to WAC.",
        papersUsed: [""]
    },
    {
        year: 1975,
        name: "Walker & Associates 75",
        flightID: "?",
        exactDate: "1975-03-27",
        company: "Walker & Associates",
        color: "Black & White",
        dataLocation: "Nv5 ",
        flightPathLink: "",
        notes: "Note this is a unique set in 1975 not the one held at Public works.",
        papersUsed: [""]
    },
    {
        year: 1975,
        name: "VDWP0",
        flightID: "VDWP0",
        exactDate: "1975-09-01",
        company: "Walker & Associates",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1976,
        name: "NW-C-76",
        flightID: "NW-C-76",
        exactDate: "1976-05-09",
        company: "DNR / WAC",
        color: "Color",
        dataLocation: "WhatcomCd / DNR",
        flightPathLink: "1976.jpg",
        notes: "First color photos (I think) That cover most of the whole county! Good quality and cool photos.",
        papersUsed: [""]
    },
    {
        year: 1978,
        name: "NSR",
        flightID: "NSR",
        exactDate: "1978-06-27",
        company: "?",
        color: "Black & White",
        dataLocation: "WhatcomCd",
        flightPathLink: "",
        notes: "This is the 1 record held by WhatcomCd that I dont know much about. Maybe this is nw-78? There is no other online records, No other records relate. I have asked the cd(aka usda office) and they told me that they recieved these records from various sources over the years, and between office changes that some may have been lost. Unfortunately they could not spend more time on my request so I have been unable to see any records for any clues. Please contact me if you know more thanks.",
        papersUsed: [""]
    },
    {
        year: 1978,
        name: "NW-78",
        flightID: "NW-78",
        exactDate: "1978-06-03",
        company: "DNR / WAC",
        color: "Black & White",
        dataLocation: "Dnr / partial WWU-Center for Pacific Northwest Studies / Whatcom Public Works / partial UW",
        flightPathLink: "1978.jpg",
        notes: "UW has not too many photos, but a good index.",
        papersUsed: [""]
    },
    {
        year: 1978,
        name: "53073",
        flightID: "53073",
        exactDate: "1978-07-18",
        company: "USDA / Western Aerial Contractors",
        color: "Black & White",
        dataLocation: "USDA / partial WWU-Center for Pacific Northwest Studies ",
        flightPathLink: "53073.jpg",
        notes: "You can get it from USDA at a good scan.",
        papersUsed: [""]
    },
    {
        year: 1979,
        name: "I5-79",
        flightID: "I5-79",
        exactDate: "1979-07-14",
        company: "Wa.DOT / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1980,
        name: "O-80-B-1-1-2",
        flightID: "O-80-B-1-1-2",
        exactDate: "1980-09-08",
        company: "North Pacific Aerial Surveys",
        color: "Infrared & Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1981,
        name: "Nhap80 / Hap80/ NHap83",
        flightID: "Nhap80",
        exactDate: "1980-07-08",
        company: "Mark Hurd Aerial Surveys",
        color: "Infrared & Black & White",
        dataLocation: "EarthExplorer / UW ",
        flightPathLink: "EarthExplorer",
        notes: "1981-1983",
        papersUsed: [""]
    },
    {
        year: 1982,
        name: "DNR?",
        flightID: "Dnr?",
        exactDate: "1982",
        company: "DNR",
        color: "",
        dataLocation: "WWU-Center for Pacific Northwest Studies  ",
        flightPathLink: "",
        notes: "Dont know a lot, likely a map only",
        papersUsed: [""]
    },
    {
        year: 1983,
        name: "NW-C-83",
        flightID: "NW-C-83",
        exactDate: "1983-07-18",
        company: "DNR / WAC",
        color: "Color",
        dataLocation: "DNR / Partial WWU-Center for Pacific Northwest Studies  ",
        flightPathLink: "1983.jpg",
        notes: "",
        papersUsed: [""]
    },   
    {
        year: 1983,
        name: "OS 83-84",
        flightID: "OS 83-84",
        exactDate: "1983-07-18",
        company: "DNR",
        color: "Black & White",
        dataLocation: "DNR  , Map at UW",
        flightPathLink: "",
        notes: "Map style from OS-84. Paper says Compiled from photography flown in 1984 (OS-84) So I have no idea how it was flown a year after this map was made...",
        papersUsed: [""]
    },
    {
        year: 1984,
        name: "OS-84",
        flightID: "OS-84",
        exactDate: "1984-07-14",
        company: "DNR / WAC",
        color: "Black & White",
        dataLocation: "DNR ",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1985,
        name: "C-BEL-85",
        flightID: "C-BEL-85",
        exactDate: "1985-03-15",
        company: "",
        color: "Black & White",
        dataLocation: "Partial WWU-Center for Pacific Northwest Studies ",
        flightPathLink: "",
        notes: "Just Bellingham",
        papersUsed: [""]
    },
    {
        year: 1985,
        name: "VFGDC",
        flightID: "VFGDC",
        exactDate: "1985-08-13",
        company: "DNR",
        color: "Color",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1986,
        name: "Whatcom 86",
        flightID: "Whatcom-86",
        exactDate: "1986",
        company: "",
        color: "Black & White",
        dataLocation: "Partial WWU-Center for Pacific Northwest Studies",
        flightPathLink: "",
        notes: "This is a series that I would like to know more about, Seen in person with the text whatcom 86 on them. May also be a reprint of the wac 1986 flight? ",
        papersUsed: [""]
    },
    {
        year: 1986,
        name: "USGS",
        flightID: "",
        exactDate: "1986",
        company: "",
        color: "",
        dataLocation: "Partial WWU-Center for Pacific Northwest Studies",
        flightPathLink: "",
        notes: "This is a WAC 1986 flight I dont know a ton about. ",
        papersUsed: [""]
    },
    {
        year: 1987,
        name: "NW-87",
        flightID: "NW-87",
        exactDate: "1987-08-02",
        company: "DNR / Sound Aerial Surveys",
        color: "Black & White",
        dataLocation: "DNR / Partial WWU-Center for Pacific Northwest Studies",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1987,
        name: "CH2M-1987-CAN5-Ferndale",
        flightID: "CH2M-1987-CAN5-Ferndale",
        exactDate: "1987-03-29",
        company: "CH2M Hill ",
        color: "Color",
        dataLocation: "UC Santa Barbara",
        flightPathLink: "https://mil.library.ucsb.edu/apcatalog/report/report.php?filed_by=CH2M-1987-CAN5-Ferndale",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1988,
        name: "16n-6",
        flightID: "16n-6",
        exactDate: "1988-03-16",
        company: "nv5",
        color: "Black & White",
        dataLocation: "nv5",
        flightPathLink: "",
        notes: "Flown by Walker & Associates",
        papersUsed: [""]
    },
    {
        year: 1988,
        name: "I5-88",
        flightID: "I5-88",
        exactDate: "1988-08-31",
        company: "Wa.Dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1989,
        name: "VFLVC",
        flightID: "GS-VFLVC-C",
        exactDate: "1989-04-29",
        company: "Keystone Aerial Surveys",
        color: "Color",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1989,
        name: "S89019",
        flightID: "S89019",
        exactDate: "1989-11-12",
        company: "",
        color: "",
        dataLocation: "WWU-Center for Pacific Northwest Studies",
        flightPathLink: "",
        notes: " Only Nooksack river flood",
        papersUsed: [""]
    },
    {
        year: 1990,
        name: "Napp",
        flightID: "NappW",
        exactDate: "1990-7-10",
        company: "Horizons Inc",
        color: "Black & White",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1991,
        name: "NW-91",
        flightID: "NW-91",
        exactDate: "1991-06-28",
        company: "dnr / Sound Aerial Surveys",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "1991.jpg",
        notes: "Not to be confused with nw-h-91",
        papersUsed: [""]
    },
    {
        year: 1991,
        name: "NW-h-91",
        flightID: "NW-h-91",
        exactDate: "1991-07-22",
        company: "dnr / Keystone Aerial Surveys",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "Not to be confused with nw-91",
        papersUsed: [""]
    },
    {
        year: 1992,
        name: "15-5",
        flightID: "15-5",
        exactDate: "1992-04-02",
        company: "nv5",
        color: "Color",
        dataLocation: "nv5",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1992,
        name: "I5-92",
        flightID: "I5-92",
        exactDate: "1992-06-25",
        company: "Wa.Dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1993,
        name: "I5-93",
        flightID: "I5-93",
        exactDate: "1993-06-25",
        company: "Wa.Dot / DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1994,
        name: "Wac 1994",
        flightID: "",
        exactDate: "1994",
        company: "Western Aerial Contractors",
        color: "Color",
        dataLocation: "U of Oregon",
        flightPathLink: "",
        notes: "I think that this may also be under the name of Walker & Associates for the river project. Lot of things line up.",
        papersUsed: [""]
    },
    {
        year: 1994,
        name: "94-140-04800",
        flightID: "94-140-04800",
        exactDate: "1994-08-30",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer / UC Santa Barbara",
        flightPathLink: "https://mil.library.ucsb.edu/apcatalog/report/report.php?filed_by=94-140-04800",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1994,
        name: "94-081-04719",
        flightID: "94-081-04719",
        exactDate: "1994-04-23",
        company: "NASA",
        color: "Infrared",
        dataLocation: "EarthExplorer / UC Santa Barbara",
        flightPathLink: "https://mil.library.ucsb.edu/apcatalog/report/report.php?filed_by=94-081-04719",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 1995,
        name: "NW-95",
        flightID: "NW-95",
        exactDate: "1995-05-24",
        company: "DNR / WAC",
        color: "Black & White",
        dataLocation: "Partial WhatcomCd / DNR / Partial WWU-Center for Pacific Northwest Studies/ Whatcom Public Works ",
        flightPathLink: "1995.jpg",
        notes: "I think this again circulated under Walker & Associates in the River project paper. Note tho that each set has a different date, river says 3/march while dnr says 5/may, this lines up with Whatcom Public works print.",
        papersUsed: [""]
    },
    {
        year: 1997,
        name: "nv5",
        flightID: "",
        exactDate: "1997-06-17",
        company: "nv5",
        color: "",
        dataLocation: "nv5",
        flightPathLink: "",
        notes: "I think this again circulated under Walker & Associates in the River project paper. Held by nv5 now.",
        papersUsed: [""]
    },
    {
        year: 1998,
        name: "DOQ",
        flightID: "DOQ ",
        exactDate: "1992-2002",
        company: "USGS",
        color: "Various",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "Various data in various formats",
        papersUsed: [""]
    },
    {
        year: 1998,
        name: "nw-h-98",
        flightID: "nw-h-98 ",
        exactDate: "1998-07-16",
        company: "DNR",
        color: "Black & White",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2000,
        name: "NWR Block",
        flightID: "NWR Block",
        exactDate: "2000-08-05",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2001,
        name: "NW-C-01",
        flightID: "NW-C-01",
        exactDate: "2001-07-25",
        company: "DNR / WAC",
        color: "Color",
        dataLocation: "Uw / DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2002,
        name: "Walker & Associates",
        flightID: "",
        exactDate: "2002",
        company: "",
        color: "",
        dataLocation: "",
        flightPathLink: "",
        notes: "Dont know a ton about this one, may just be mis dated nw-c-01?",
        papersUsed: [""]
    },
    {
        year: 2003,
        name: "INTL Border Block",
        flightID: "INTL Border Block",
        exactDate: "2003-06-06",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "The Us/Canada border and a pretty wide stretch around it as well",
        papersUsed: [""]
    },
    {
        year: 2003,
        name: "NWC-QT",
        flightID: "NWC-QT",
        exactDate: "2003-08-20",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2004,
        name: "NAIP",
        flightID: "NAIP 04",
        exactDate: "2004-10-20",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs",
        flightPathLink: "",
        notes: " See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2005,
        name: "NAIP",
        flightID: "NAIP 05",
        exactDate: "2005-09-15",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs",
        flightPathLink: "",
        notes: " See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2003,
        name: "I5-05",
        flightID: "I5-05",
        exactDate: "2005-02-23",
        company: "Wa.Dot / DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2006,
        name: "NAIP",
        flightID: "NAIP 06",
        exactDate: "2006-07-02",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73. Note that the DNR holds the original film scans for this Naip project!",
        papersUsed: [""]
    },
    {
        year: 2006,
        name: "OrthoImage",
        flightID: "OrthoImage",
        exactDate: "2006-04-01",
        company: "",
        color: "Color",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2006,
        name: "NW-Whatcom",
        flightID: "NW-Whatcom",
        exactDate: "2006-07-16",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2007,
        name: "NWC-07",
        flightID: "NWC-07",
        exactDate: "2007-07-09",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2008,
        name: "OrthoImage",
        flightID: "OrthoImage",
        exactDate: "2008-09-16",
        company: "",
        color: "Color",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2009,
        name: "OrthoImage",
        flightID: "OrthoImage",
        exactDate: "2009-05-28",
        company: "",
        color: "Color",
        dataLocation: "EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2009,
        name: "I5-09",
        flightID: "I5-09",
        exactDate: "2009-08-20",
        company: "DNR",
        color: "Color",
        dataLocation: "DNR",
        flightPathLink: "",
        notes: "",
        papersUsed: [""]
    },
    {
        year: 2009,
        name: "NAIP",
        flightID: "NAIP 09",
        exactDate: "2009-08-01",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2011,
        name: "NAIP",
        flightID: "NAIP 11",
        exactDate: "2011-08-26",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2013,
        name: "NAIP",
        flightID: "NAIP 13",
        exactDate: "2013-09-10",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2015,
        name: "NAIP",
        flightID: "NAIP 15",
        exactDate: "2015-09-28",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2017,
        name: "NAIP",
        flightID: "NAIP 17",
        exactDate: "2017-09-02",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2019,
        name: "NAIP",
        flightID: "NAIP 19",
        exactDate: "2019-08-06",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2019,
        name: "Vexcel",
        flightID: "Vexcel",
        exactDate: "2019-08-05",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42",
        flightPathLink: "Skifi",
        notes: "I like Skifi as they are easy to work with. ",
        papersUsed: [""]
    },
    {
        year: 2020,
        name: "Vexcel",
        flightID: "Vexcel",
        exactDate: "2020-07-25",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42",
        flightPathLink: "Skifi",
        notes: "I like Skifi as they are easy to work with. ",
        papersUsed: [""]
    },
    {
        year: 2021,
        name: "Vexcel",
        flightID: "Vexcel",
        exactDate: "2020-07-03",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42",
        flightPathLink: "Skifi",
        notes: "I like Skifi as they are easy to work with. ",
        papersUsed: [""]
    },
    {
        year: 2021,
        name: "NAIP",
        flightID: "NAIP 21",
        exactDate: "2021-07-19",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs ",
        flightPathLink: "",
        notes: "See https://nrcs.app.box.com/v/naip , Whatcom is grid #73.",
        papersUsed: [""]
    },
    {
        year: 2022,
        name: "Vexcel",
        flightID: "Vexcel",
        exactDate: "2022-07-20",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42",
        flightPathLink: "Skifi",
        notes: "I like Skifi as they are easy to work with. ",
        papersUsed: [""]
    },
    {
        year: 2023,
        name: "Vexcel",
        flightID: "Vexcel",
        exactDate: "2023-05-25",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42",
        flightPathLink: "Skifi",
        notes: "I like Skifi as they are easy to work with. ",
        papersUsed: [""]
    },
    {
        year: 2023,
        name: "Hexagon Aerial",
        flightID: "Hexagon Aerial",
        exactDate: "2023-07",
        company: "Hexagon",
        color: "Color",
        dataLocation: "Hexagon / up42",
        flightPathLink: "Hexagon",
        notes: "Just order directly from Hexagon and check your email. ",
        papersUsed: [""]
    },

    {
        year: 2023,
        name: "NAIP",
        flightID: "NAIP 23",
        exactDate: "2023-09-15",
        company: "USDA",
        color: "Color",
        dataLocation: "nrcs / EarthExplorer",
        flightPathLink: "EarthExplorer",
        notes: "2006 onward is on EarthExplorer as well See https://nrcs.app.box.com/v/naip , Whatcom is grid #73 ",
        papersUsed: [""]
    },
    {
        year: 2024,
        name: "Vexcel Aerial",
        flightID: "Vexcel Aerial",
        exactDate: "2024",
        company: "Vexcel",
        color: "Color",
        dataLocation: "Vexcel / Skifi / up42 ",
        flightPathLink: "Skifi",
        notes: "Personal users can order from Skifi.",
        papersUsed: [""]
    },
    {
        year: 2345,
        name: "Other data",
        flightID: "OTH",
        exactDate: "2345",
        company: "Various / AirGraphics /Air Photo inc(June 23rd 2004 & august 1980) /vintageaerial.com/ ",
        color: "Color",
        dataLocation: "?",
        flightPathLink: "?",
        notes: "These are oblique photos mostly of houses and farms. Sources include Air graphics/Air Photo inc/ vintageaerial.com",
        papersUsed: [""]
    },
];
function groupByDecade(data) {
    const groups = {};
    data.forEach(item => {
        const decade = Math.floor(item.year / 10) * 10;
        if (!groups[decade]) groups[decade] = [];
        groups[decade].push(item);
    });
    return groups;
}

document.addEventListener('DOMContentLoaded', () => {
    const yearListEl = document.querySelector('.year-list');
    const infoPanelEl = document.querySelector('.info-panel');
    const infoTitleEl = document.getElementById('info-title');
    const infoDetailsEl = document.getElementById('info-details');
    const closeBtn = document.getElementById('close-btn');
    const toggleBtn = document.getElementById('toggle-earthexplorer');

    if (!yearListEl || !infoPanelEl || !infoTitleEl || !infoDetailsEl || !closeBtn || !toggleBtn) {
        console.error("One or more required elements are missing in the HTML.");
        return;
    }

    const decades = groupByDecade(seriesData);
    // Sort decades
    const sortedDecades = Object.keys(decades).map(d => parseInt(d)).sort((a, b) => a - b);

    // Keep track of whether we are hiding EarthExplorer items
    let hideEarthExplorer = false;

    function renderList() {
        yearListEl.innerHTML = '';
        sortedDecades.forEach(decade => {
            const decadeHeader = document.createElement('h2');
            decadeHeader.textContent = `${decade}s`;
            yearListEl.appendChild(decadeHeader);

            // Sort series by year within this decade
            decades[decade].sort((a, b) => a.year - b.year);

            decades[decade].forEach(item => {
                // If hiding EarthExplorer, skip these items
                if (hideEarthExplorer && item.flightPathLink === "EarthExplorer") {
                    return;
                }
                
                const seriesItem = document.createElement('div');
                seriesItem.className = 'series-item';
                seriesItem.textContent = `${item.year} - ${item.name} (${item.flightID || 'No ID'})`;
                seriesItem.addEventListener('click', () => showInfo(item));
                yearListEl.appendChild(seriesItem);
            });
        });
    }

    function showInfo(item) {
        let flightPathHTML = '';
        if (item.flightPathLink) {
            let link = item.flightPathLink.trim();

            // If link ends with a known image extension, link to indexs/<filename>
            const imageExtensions = /\.(jpg|jpeg|png|gif)$/i;
            if (imageExtensions.test(link)) {
                link = `indexs/${link}`;
            } 
            // If flightPathLink is EarthExplorer
            else if (link.toLowerCase() === "earthexplorer") {
                link = "https://earthexplorer.usgs.gov/";
            }

            flightPathHTML = `
                <p><strong>Flight Path:</strong> 
                    <a href="${link}" target="_blank" rel="noopener noreferrer">
                        ${item.flightPathLink}
                    </a>
                </p>
            `;
        }

        infoTitleEl.textContent = `${item.year} - ${item.name}`;
        infoDetailsEl.innerHTML = `
            <p><strong>Flight ID:</strong> ${item.flightID || ''}</p>
            <p><strong>Exact Date:</strong> ${item.exactDate || ''}</p>
            <p><strong>Company:</strong> ${item.company || ''}</p>
            <p><strong>Color/BW:</strong> ${item.color || ''}</p>
            <p><strong>Data Location:</strong> ${item.dataLocation || ''}</p>
            ${flightPathHTML}
            ${item.notes ? `<p><strong>Notes:</strong> ${item.notes}</p>` : ''}
            ${
                item.papersUsed && item.papersUsed.length > 0 && item.papersUsed[0] !== '' 
                    ? `<p><strong>Papers Used:</strong> ${item.papersUsed.join(', ')}</p>` 
                    : ''
            }
        `;

        infoPanelEl.classList.add('active');
    }

    // Close button handler
    closeBtn.addEventListener('click', () => {
        infoPanelEl.classList.remove('active');
    });

    // Toggle EarthExplorer visibility
    toggleBtn.addEventListener('click', () => {
        hideEarthExplorer = !hideEarthExplorer;
        toggleBtn.textContent = hideEarthExplorer ? 'Show EarthExplorer' : 'Hide EarthExplorer';
        renderList();
    });

    document.addEventListener('click', (event) => {
        if (window.innerWidth <= 700) {
            if (!infoPanelEl.contains(event.target) && 
                !yearListEl.contains(event.target) && 
                !event.target.classList.contains('series-item')) {
                infoPanelEl.classList.remove('active');
            }
        }
    });

    renderList();
});
