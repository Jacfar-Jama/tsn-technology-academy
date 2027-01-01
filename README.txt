TSN TECHNOLOGY ACADEMY — WEBSITE PROJECT
==========================================

YOUR LOGO IS NOW INCLUDED
The three supplied logo colour versions have been added:
  assets/images/tsn-logo-orange.png  (default website logo)
  assets/images/tsn-logo-purple.png
  assets/images/tsn-logo-green.png

The orange logo is currently used in the header and footer on all five pages.
To change the website to purple or green, open each HTML file and replace
"tsn-logo-orange.png" with "tsn-logo-purple.png" or "tsn-logo-green.png".

PROJECT STRUCTURE
  tsn-technology-academy/
  ├── index.html                 Homepage — open this file to test locally
  ├── programs.html              Training areas
  ├── courses.html               Course listing and filters
  ├── contact.html               Contact details and links
  ├── certificates.html          Certificate presentation gallery
  ├── README.txt                 These instructions
  └── assets/
      ├── css/
      │   └── style.css          Website layout, colours and responsive design
      ├── js/
      │   ├── main.js            Navigation and shared page behaviour
      │   ├── home.js            Homepage course cards
      │   ├── courses.js         Course listing and filtering
      │   └── courses-data.js    Edit course information here
      └── images/
          ├── tsn-logo-orange.png
          ├── tsn-logo-purple.png
          └── tsn-logo-green.png

HOW TO TEST ON YOUR WINDOWS PC
1. Download TSN-Technology-Academy-Website.zip.
2. In File Explorer, find the downloaded ZIP file.
3. Right-click it and select "Extract All...".
4. Choose a folder you can find easily (for example, Desktop), then click Extract.
5. Open the extracted "tsn-technology-academy" folder.
6. Double-click index.html. It should open in Microsoft Edge or Google Chrome.
7. Use the navigation links to test Home, Programs, Courses, Gallery and Contact.
8. Keep the whole folder together. Do not move index.html away from the assets folder.

OPTIONAL: TEST WITH VISUAL STUDIO CODE
1. Install Visual Studio Code.
2. Open Visual Studio Code.
3. Select File > Open Folder.
4. Select the extracted "tsn-technology-academy" folder.
5. Open Extensions and install "Live Server".
6. Right-click index.html and choose "Open with Live Server".
This is optional; double-clicking index.html is enough for this static site.

HOW TO CHANGE THE LOGO COLOUR
The website currently uses the orange logo. In index.html, programs.html,
courses.html, certificates.html and contact.html, find:
  assets/images/tsn-logo-orange.png
Replace it with one of:
  assets/images/tsn-logo-purple.png
  assets/images/tsn-logo-green.png
Save all changed files and refresh your browser.

HOW TO EDIT COURSES
1. Open assets/js/courses-data.js in Notepad or Visual Studio Code.
2. Find the tsnCourses list.
3. Copy an existing course object, including its opening and closing braces.
4. Paste it before the final closing ];.
5. Change its id, title, category, provider, description, level, image and imageAlt.
6. Keep every course id unique.
7. Set published: true to show it, or published: false to hide it.
8. Save and refresh the website.
Only publish confirmed dates and course details. The homepage displays the
first three published courses.

WEBSITE FILES AND CODE
- index.html: homepage structure and content.
- programs.html: programs page structure and content.
- courses.html: courses page structure and content.
- contact.html: contact page structure and content.
- certificates.html: certificate presentation gallery.
- assets/js/certificates-data.js: editable gallery photo list.
- assets/js/certificates.js: gallery rendering and full-size photo viewer.
- assets/css/style.css: colours, fonts, spacing, mobile layout and appearance.
- assets/js/main.js: shared navigation and footer behaviour.
- assets/js/home.js: homepage course rendering.
- assets/js/courses.js: course page rendering and filtering.
- assets/js/courses-data.js: editable course data.
- assets/images/: supplied TSN logos and locally stored Pexels photos.
- assets/images/SOURCES.md: photo sources and replacement instructions.

CONTACT DETAILS INCLUDED
TSN Technology Academy
Barsame Business Center, Hargeisa, Somaliland
https://tsntechnologyacademy.com
info@tsntechnologyacademy.com
tsntechnologyacad@gmail.com
WhatsApp: +252 63 7979800
Facebook: https://facebook.com/tsn-technology
TikTok: https://www.tiktok.com/@tsntechnologyacademy

IMPORTANT
This is a static website. It does not include a database, login system,
student registration system or server-side contact form. WhatsApp and email
links open the relevant external application. Before publishing publicly,
check all course details, permissions and contact information, and host the
site using HTTPS.

CERTIFICATE GALLERY
The Gallery link opens certificates.html. Photos are organised into albums.
The Frontend & Backend Graduation 2025 album contains 19 photos.
The Networking & Cybersecurity Rack Building 2026 album contains 7 photos
of students building a rack for networking and cybersecurity practice.
Open an album to browse its photos; select a photo for full-size viewing.
Use Previous/Next or the arrow keys to browse, and Escape or Close to exit.
The All albums button returns to the album covers.

HOW TO ADD PHOTOS OR ALBUMS
1. Save photos in assets/images/certificates/ (a subfolder per album is useful).
2. Open assets/js/certificates-data.js and add entries to tsnCertificates:

   {
     image: "assets/images/certificates/your-album/your-photo.jpg",
     alt: "Describe the photograph for visitors using screen readers",
     album: "Your album name"
   }

Use the same album name to group photographs. A new album name creates a new
album automatically. The first photo is the cover, and entries set the order.
Separate entries with commas. Photo titles and subtitles are not displayed.
3. Save and deploy the data file with the photos, then refresh the Gallery.

This static website has no admin upload form; update these files to add photos.
