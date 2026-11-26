document.querySelector('#appointment')?.insertAdjacentHTML('afterbegin', `
  <div class="container appointment-grid">
  <div class="appointment-copy">
  <div class="eyebrow eyebrow-light">LET’S GET YOU STARTED</div><h2>Book an appointment</h2>
  <p>Tell us what you need and our team will help coordinate your appointment.</p>
  <div class="appointment-contact"><a href="tel:+919701055516">☎ &nbsp;+91 97010 55516</a><a href="mailto:genx.advanced.diagnostics@gmail.com">✉ &nbsp;Email our team</a></div>
  <div class="appointment-hours"><span>OPEN DAILY</span><b>Mon–Sat&nbsp; 6:00 AM – 10:00 PM</b><b>Sunday&nbsp; 6:00 AM – 5:00 PM</b></div></div>
  <form class="booking-form" id="appointment-form">
  <div class="form-head"><span>BOOK AN APPOINTMENT</span><small>Fields marked * are required</small></div>
  <div class="form-grid"><label>Patient name *<input name="name" required autocomplete="name" placeholder="Your full name"></label><label>Mobile number *<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number"></label><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com"></label><label>Select service<select name="service"><option value="">Choose a service</option></select></label><label>Select health package<select name="package"><option value="">Choose a package</option></select></label><label>Preferred date<input name="date" type="date"></label><label>Preferred time<select name="time"><option value="">Select a time</option><option>6:00 AM – 9:00 AM</option><option>9:00 AM – 12:00 PM</option><option>12:00 PM – 4:00 PM</option><option>4:00 PM – 10:00 PM</option></select></label><label>Appointment type<select name="visit"><option>Visit centre</option><option>Home sample collection</option></select></label><label class="full-field">Anything else? (optional)<textarea name="message" rows="2" placeholder="Share a note with our team"></textarea></label></div>
  <button class="btn btn-primary form-submit" type="submit">Continue to WhatsApp <span>↗</span></button>
  <p class="form-status" id="form-status" role="status">Your details will open in WhatsApp for you to review and send. No booking is confirmed until our team responds.</p>
  </form></div>
`);
