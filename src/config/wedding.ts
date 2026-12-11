// ============================================================
//  SAKURA BLOOM â€” WEDDING TEMPLATE SETTINGS
//  Change the values below for each new couple.
//  Every page (intro screen, invitation, admin) reads from here.
// ============================================================

export const WEDDING = {
  groom: {
    name: 'Subhashana',
    parents: 'Son of Mr. & Mrs. Liyanage',
  },
  bride: {
    name: 'Shashini',
    parents: 'Daughter of Mr. & Mrs. Thilakarathne',
  },

  // Used by the countdown timer (YYYY-MM-DDTHH:MM:SS, 24-hour local time)
  dateISO: '2027-01-18T11:00:00',
  // How the date is written on the page
  dateText: 'January 18, 2027',
  monthYearText: 'January 2027',

  // Shown on the first screen (intro video), under the names and date
  introTime: 'Poruwa Ceremony â€¢ 11:15 AM',

  venue: {
    name: 'Rimakvin River Edge Resort & Banquet',
    // Optional â€” leave empty to hide
    hall: '',
    city: '',
    quote: '"A beautiful and sacred place where we will unite and celebrate our love with joy."',
    mapUrl:
      'https://maps.google.com/maps/place//data=!4m2!3m1!1s0x3ae18197f5a0bcd7:0x539c88c379c8efd0?entry=s&sa=X&ved=2ahUKEwi3xZ21mcGYAxXNU0EAHYnQMRYQ4kB6BAgWEAA&hl=en',
    // Optional venue photo (URL or /public path). Empty = sakura artwork.
    imageUrl: '',
  },

  // Times listed in the ceremony section (add, remove or reorder freely)
  schedule: [
    { label: 'Reception', time: '11:00 AM' },
    { label: 'Poruwa Ceremony', time: '11:15 AM' },
    { label: 'Departure', time: '3:48 PM' },
  ],

  // Files in the /public folder
  // First screen image (shown before the video plays). Tip: use the video's first frame.
  introImage: '/intro-poster.jpg',
  introVideo: '/Couple_walking_along_wooden_pathway_547230dd.mp4',
  music: '/Christina Perri - A Thousand Years [Official Music Video] - Christina Perri.mp3',

  // Google Apps Script web app URL that saves RSVPs and wishes
  // (deploy google-apps-script/code.gs and paste the /exec URL here)
  formsScriptUrl: 'https://script.google.com/macros/s/AKfycbzHxjdelEn9jmz3A0WQW_2aVqkAgTgz-hrzr_-i4zCWz5Lq1Zbgssp2dXuAJI5sSKhw/exec',
};

export const COUPLE_NAMES = `${WEDDING.groom.name} & ${WEDDING.bride.name}`;
