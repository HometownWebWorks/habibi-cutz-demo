const animatedBlocks = document.querySelectorAll(
  ".intro-strip, .section-copy, .booking-form, .section-head, .services-grid article, .service-list, .map-card, .location-copy, .hours-card, .reviews-grid blockquote"
);

animatedBlocks.forEach((el) => {
  el.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  animatedBlocks.forEach((el) => {
    revealObserver.observe(el);
  });
} else {
  animatedBlocks.forEach((el) => {
    el.classList.add("show");
  });
}

const dateInput = document.querySelector("#dateSelect");
const bookingForm = document.querySelector("#bookingForm");
const bookingResult = document.querySelector("#bookingResult");

if (dateInput) {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  const localDate = new Date(today.getTime() - offset * 60 * 1000);
  dateInput.min = localDate.toISOString().split("T")[0];
  dateInput.value = dateInput.min;
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const service = document.querySelector("#serviceSelect").value;
    const barber = document.querySelector("#barberSelect").value;
    const date = document.querySelector("#dateSelect").value;
    const time = document.querySelector("#timeSelect").value;

    bookingResult.textContent = `${service} requested for ${date} at ${time} with ${barber}. Call (252) 329-2757 to confirm this demo booking.`;
  });
}
