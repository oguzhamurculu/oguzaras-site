// Tüm site ayarları tek yerde. Değiştirmek istediğinde sadece burayı düzenle.

export const SITE = {
  name: "Oğuz Aras Danışmanlık",
  phone: "+905051748266",
  phoneDisplay: "+90 505 174 82 66",
  whatsappMessage: "Merhaba, Oğuz Aras Danışmanlık hakkında bilgi almak istiyorum.",
  studentPanel: "https://sat.oguzaras.com",
};

export const waLink = `https://wa.me/${SITE.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
