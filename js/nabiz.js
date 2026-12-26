/* Sayfa açık olduğu sürece 30 saniyede bir sunucuya küçük bir "buradayım" isteği gönderir.
   Böylece tarayıcının sunucuyla bağlantısı açık kalır ve IIS o an sitede kaç kişi olduğunu bağlantı sayısıyla bilir.
   Sınır 1000 kişi (sunucu/kur.ps1). Hiçbir kişisel bilgi gönderilmez; çerez yok. */
(function(){function n(){fetch('/nabiz.txt',{cache:'no-store'}).catch(function(){})}setInterval(n,30000)})();
