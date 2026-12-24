// @ts-check
// The code in the QR of each member ID. The QR is printed, so a code is permanent:
// - Never change the code of a member, also when the name or the role changes.
// - Never use the code of a former member again. Keep the line and write null.
// - Give a new member the next number, at the end of the list.
// The codes are public. They are not student numbers, and they prove nothing by
// themselves: the officer at the door compares the person with the ID.

/** @type {Record<string, string | null>} */
export const CODES = {
  'DG-0001': 'Lenard Angelo A. Olajay',
  'DG-0002': 'Rodjie Arthur P. Ausan',
  'DG-0003': 'Terrance Evan I. Clark',
  'DG-0004': 'Rod Michael I. Contado',
  'DG-0005': 'Doreen Kay P. Lachica',
  'DG-0006': 'Matter Leouise T. Marte',
  'DG-0007': 'Daniel Joseph R. Orlina',
  'DG-0008': 'Kristian L. Regidor',
  'DG-0009': 'Rance Ashriel R. Sabino',
  'DG-0010': 'Aldrin Kyle Delfin',
  'DG-0011': 'Lance Kyle F. Ebue',
  'DG-0012': 'Jade N. Salvador',
  'DG-0013': 'Nadah Isidro',
  'DG-0014': 'Arnold R. Paghunasan',
  'DG-0015': 'John Emmanuel T. Suante',
  'DG-0016': 'Ralph Xavier Z. Macabante',
  'DG-0017': 'Sean Myco R. Alcala',
  'DG-0018': 'Jan Aris P. Andrade',
  'DG-0019': 'Margarett Shine E. Arevalo',
  'DG-0020': 'Lian Grace A. Belejerdo',
  'DG-0021': 'Rechmart T. Caballero',
  'DG-0022': 'Maelbert C. Colesio',
  'DG-0023': 'Rob Edward I. Contado',
  'DG-0024': 'Adrian P. Coscolluela',
  'DG-0025': 'Kim L. Cosepe',
  'DG-0026': 'Atheena Hylshein C. Crisostomo',
  'DG-0027': 'Ramelie Jane S. Cuarez',
  'DG-0028': 'Al Jairus T. Dela Cruz',
  'DG-0029': 'Charles Francis V. Dela Ostia',
  'DG-0030': 'Geoffrey Jheanne P. Dollentas',
  'DG-0031': 'Anuel Epifan B. Inosanto',
  'DG-0032': 'Clyde D. Jarandilla',
  'DG-0033': 'Franz Benielle B. Lasap',
  'DG-0034': 'Sheila Sophie Mae M. Macavinta',
  'DG-0035': 'Kurt Vergel A. Mariano',
  'DG-0036': 'Renz Joshua V. Nedic',
  'DG-0037': 'Jasper Andrew E. Pangan',
  'DG-0038': 'Renzel Parohinog',
  'DG-0039': 'Ashera Gail L. Parrocha',
  'DG-0040': 'Mara T. Remaneses',
  'DG-0041': 'Reid Jeirmaine M. Reyes',
  'DG-0042': 'Isaiah Gemar C. Roldan',
  'DG-0043': 'Micah Angelu S. Sabala',
  'DG-0044': 'Kenzo I. Soguilon',
  'DG-0045': 'Julian Jade D. Tolentino',
};

/** Reads the member code from the text of a QR, for example https://example.org/m/DG-0001/ @param {string} text */
export const codeFrom = (text) => /\/m\/(DG-\d{4})\/?$/.exec(text.trim())?.[1] ?? null;
