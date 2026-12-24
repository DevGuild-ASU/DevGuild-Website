# Attendance with the member ID

The QR on a member ID contains one short link, for example `https://devguild-asu.github.io/DevGuild-Website/m/DG-0001/`.

- A phone camera opens the public profile of the member.
- The scanner page (`/scan/`) reads the code `DG-0001` and records the attendance.

The records go to a private Google Sheet.
This repository and the website contain no attendance data and no key.

## Set up the Google Sheet (one time)

1. Make a new Google Sheet with the name "DevGuild Attendance".
2. In the Sheet, open **Extensions > Apps Script**.
3. Delete the text in the editor, paste all of [`Code.gs`](Code.gs), and save.
4. Select **Deploy > New deployment**, and select the type **Web app**.
5. Set **Execute as** to **Me**, and **Who has access** to **Anyone**.
6. Select **Deploy**, allow the access that Google asks for, and copy the **Web app URL**.
7. Go back to the Sheet and load the page again.
8. Select **Attendance > Get the scanner link**, and paste the URL.
9. Send the link that you get only to the officers who scan.

"Anyone" lets the scanner page reach the script.
The script refuses each request that does not have the private key in the scanner link.

If the link goes to a wrong person, select **Attendance > Block all old scanner links**, then get a new link.
If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version**, so that the URL stays the same.

## At an event

1. Open the scanner link one time on each phone. After that, open `/scan/`.
2. Choose the officer and type the event name. On a second phone, tap the event name in the list.
3. Scan the ID of each member. Compare the person with the ID and with the picture on the screen.
4. Tap **Wrong person** if they are not the same.
5. For a member without an ID, find the name and tap **Mark present**.

Open the page before the event if the connection is bad.
The scans stay on the phone and go to the Sheet when the connection is back.
To correct a record later, delete its row in the **Records** tab.

## New members

1. Add the member in `src/data/members.js`.
2. Add the next code at the end of `src/data/codes.js`. Never change a code or use it again.
3. Run `npm run qr`. The images are in the folder `qr/`.
4. Put the website live before you print the ID.

Print the QR at 20 mm or larger, dark on white, with its white border.
