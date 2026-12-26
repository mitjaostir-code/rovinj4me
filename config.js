// =========================================================================
// KONFIGURACIJA SPLETNE STRANI "ROVINJ 4 ME"
// Prilepite svoje povezave iz Google Sheets ("Publish to web" -> CSV)
// Če pustite prazno "", bo stran uporabila vgrajena privzeta besedila.
// =========================================================================

window.APP_CONFIG = {
  // 1. Povezava CSV do zavihka "Besedila" (stolpci: kljuc | sl | en)
  besedilaCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSYGJXavebiWWFnSGxFJi_hx0zcIB-SNgdB5Bm-UvGXiDdMIz4Y326wCpUPZzFw4WvYbNwyIpLom-gF/pub?gid=1741705879&single=true&output=csv",

  // 2. Povezava CSV do zavihka "Koledar" (stolpci: od_datum | do_datum | status)
  koledarCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSYGJXavebiWWFnSGxFJi_hx0zcIB-SNgdB5Bm-UvGXiDdMIz4Y326wCpUPZzFw4WvYbNwyIpLom-gF/pub?gid=401936230&single=true&output=csv",

  // 3. Web3Forms ključ za pošiljanje povpraševanj na info@rovinj4me.com
  // Brezplačen ključ pridobite na: https://web3forms.com/
  web3formsAccessKey: "9eee857d-4a00-4f62-9386-3db5e9837bcd",

  // Kontaktni e-naslov (uporabljen kot fallback in za prikaz)
  contactEmail: "info@rovinj4me.com",
  websiteUrl: "www.rovinj4me.com"
};
