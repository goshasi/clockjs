setInterval(setClock, 1000);
const hourHand = document.querySelector("[data-hour-hand]");
const minuteHand = document.querySelector("[data-minute-hand]");
const secondHand = document.querySelector("[data-second-hand]");
// bunlari çaliştirmak için bir fun. ihtiyacimiz var onuda hem elemani alacak hemde dondurme parametresi alacak fun. adi setRotation
/*
هي طريقة تنفذ وظيفة محددة على فترات زمنية محددة. 
ستستمر هذه الوظيفة في العمل حتى يتم إيقافها أو إغلاق صفحة الويب. 
يتم استخدامه بشكل شائع لمهام مثل تحديث المؤقت أو تحديث صفحة الويب أو تشغيل الرسوم المتحركة.

تأخذ طريقة setInterval 
معلمتين(parmeter): الوظيفة التي سيتم تنفيذها والفاصل الزمني بالمللي ثانية.

تعد هذه الطريقة خيارًا شائعًا لتنفيذ الإجراءات المحددة بوقت في تطبيقات الويب 
ويمكن استخدامها لإنشاء ميزات ديناميكية وتفاعلية متنوعة على موقع الويب
*/

function setClock() {
  const currentDate = new Date();
  const secondsRatio = currentDate.getSeconds() / 60;
  const minutesRatio = (secondsRatio + currentDate.getMinutes()) / 60;
  const hoursRatio = (minutesRatio + currentDate.getHours()) / 12;
  //bunlar ise akreb dönmesi için
  setRotation(secondHand, secondsRatio); // variable ,uste yaptiğimiz şey
  setRotation(minuteHand, minutesRatio);
  setRotation(hourHand, hoursRatio);
}

function setRotation(element, rotationRatio) {
  element.style.setProperty("--rotation", rotationRatio * 360);
  // setproperty ise css ten hangi özeliğe ihtiyacimiz varsa onunla aliriz.
}
setClock();
