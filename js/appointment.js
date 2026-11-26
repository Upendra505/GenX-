const form=document.querySelector('#appointment-form');form?.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#form-status');if(!form.reportValidity())return;const d=new FormData(form);if(d.get('service')==='Other laboratory test'&&!String(d.get('message')).trim()){form.elements.message.setCustomValidity('Enter the laboratory test you would like to request.');form.elements.message.reportValidity();form.elements.message.addEventListener('input',()=>form.elements.message.setCustomValidity(''),{once:true});return}const phone=String(d.get('phone')||'').replace(/\D/g,'');if(phone.length<10||phone.length>13){form.elements.phone.setCustomValidity('Enter a valid mobile number.');form.elements.phone.reportValidity();form.elements.phone.addEventListener('input',()=>form.elements.phone.setCustomValidity(''),{once:true});return}const fields=[['Patient',d.get('name')],['Mobile',d.get('phone')],['Email',d.get('email')||'Not provided'],['Service',d.get('service')||'Not selected'],['Package',d.get('package')||'Not selected'],['Preferred date',d.get('date')||'Flexible'],['Preferred time',d.get('time')||'Flexible'],['Appointment type',d.get('visit')],['Message',d.get('message')||'None']];const message='Hello GENX, I would like to request an appointment.\n\n'+fields.map(([k,v])=>`${k}: ${v}`).join('\n')+'\n\nPlease confirm availability.';const win=window.open(`https://wa.me/919701055516?text=${encodeURIComponent(message)}`,'_blank');if(win){win.opener=null;status.textContent='WhatsApp opened with your details. Review the message and tap Send to submit your appointment request. Your appointment is not confirmed until GENX responds.';status.classList.add('status-ready')}else{status.textContent='Your browser blocked the WhatsApp window. Please allow pop-ups, or call +91 97010 55516 to request your appointment.'}});
const enquiry=document.querySelector('#contact-form');enquiry?.addEventListener('submit',e=>{e.preventDefault();if(!enquiry.reportValidity())return;const d=new FormData(enquiry),phone=String(d.get('phone')||'').replace(/\D/g,'');if(phone.length<10||phone.length>13){enquiry.elements.phone.setCustomValidity('Enter a valid mobile number.');enquiry.elements.phone.reportValidity();enquiry.elements.phone.addEventListener('input',()=>enquiry.elements.phone.setCustomValidity(''),{once:true});return}const message=`Hello GENX, I have an enquiry.\nName: ${d.get('name')}\nMobile: ${d.get('phone')}\nMessage: ${d.get('message')}`;const win=window.open(`https://wa.me/919701055516?text=${encodeURIComponent(message)}`,'_blank');const status=document.querySelector('#contact-status');if(win){win.opener=null;status.textContent='WhatsApp opened with your message. Tap Send to submit your enquiry.'}else status.textContent='WhatsApp was blocked by your browser. Please call +91 97010 55516.'});
document.querySelectorAll('select[name="service"]').forEach(select => {
  if (typeof appointmentGroups === 'undefined') {
    GENX.services.forEach(([name]) => select.add(new Option(name, name)));
    return;
  }
  for (const [label, names] of appointmentGroups) {
    const group = document.createElement('optgroup');
    group.label = label;
    names.forEach(name => group.append(new Option(name, name)));
    select.append(group);
  }
});const requestedService=new URLSearchParams(location.search).get('service')||document.querySelector('select[name="service"][data-service]')?.dataset.service;if(requestedService){document.querySelectorAll('select[name="service"]').forEach(sel=>{if([...sel.options].some(o=>o.value===requestedService))sel.value=requestedService})}form?.elements.service.addEventListener('change',()=>form.elements.message.setCustomValidity(''));
const dateInput=document.querySelector('input[name="date"]');if(dateInput)dateInput.min=new Date().toISOString().split('T')[0];

const inlineBooking = document.querySelector('#appointment');
if (inlineBooking && !document.querySelector('#booking-dialog')) {
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash !== '#appointment') return;
    event.preventDefault();

    const { service, package: pkg, visit, name } = form.elements;
    if (url.searchParams.has('service')) {
      service.value = url.searchParams.get('service');
      pkg.value = '';
      form.elements.message.setCustomValidity('');
    }
    if (url.searchParams.has('package')) {
      pkg.value = url.searchParams.get('package');
      service.value = '';
      form.elements.message.setCustomValidity('');
    }
    if (link.hasAttribute('data-home-collection')) visit.value = 'Home sample collection';
    link.closest('dialog')?.close();
    inlineBooking.scrollIntoView();
    name.focus({ preventScroll: true });
  });
}
