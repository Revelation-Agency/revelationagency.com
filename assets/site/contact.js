/* The contact form: checks the fields, turns away robots, then sends the message to both inboxes. */

        /* ============================================================
           RA HOME FORM — LAYERED SPAM GATE
           ------------------------------------------------------------
           Two hard drops, both silent and never submitted:
             1. Honeypot filled
             2. A complete form in under 1.5s
           Everything else is submitted to the GHL webhook with a
           spam:{score, flags, fill_seconds} object attached. The GHL
           workflow uses that to route high-risk leads into a
           quarantine pipeline (no owner notification) instead of
           blocking at the client. Humans are never hard-stopped for
           content — routing is decided server-side.
           ============================================================ */
        (function(){
          var form = document.getElementById('ra-contact-form');
          if(!form) return;
          var statusEl = document.getElementById('ra-form-status');
          var successEl = document.getElementById('ra-form-success');
          var submitBtn = form.querySelector('.ra-form__submit');
          var submitLabel = form.querySelector('.ra-form__submit-label');
          var originalLabel = submitLabel.textContent;
          var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          var renderTs = Date.now();

          // ---- spam-gate reference data ----------------------------
          // Explicit cold-outreach / vendor framing. Patterns target
          // sales-pitch phrasing, not topic keywords, so a legitimate
          // client asking about SEO or web design isn't flagged.
          var OUTREACH_PATTERNS = [
            /\bwe(?:'| )(?:can|will|would) (?:help|rank|get|boost|grow) (?:your|you)\b/i,
            /\bwe (?:offer|provide|specialize in|are experts in)\b/i,
            /\bwe (?:noticed|came across|found|stumbled upon) your (?:site|website|business|company)\b/i,
            /\bi (?:came across|noticed|found) your (?:site|website)\b/i,
            /\b(?:rank|ranking|ranked) (?:higher|#?1|number one|on (?:the )?first page) (?:on|of) google\b/i,
            /\b(?:first|front) page of google\b/i,
            /\bguaranteed (?:results|rankings|traffic|leads)\b/i,
            /\b(?:qualified|exclusive|guaranteed) leads\b/i,
            /\bguest (?:post|posting|blog(?:ging)?)\b/i,
            /\b(?:high[- ]?quality )?back ?links?\b/i,
            /\blink[- ]?building (?:services?|package|campaign)\b/i,
            /\bwebsite (?:redesign|revamp) (?:service|offer|package|project)\b/i,
            /\b(?:affordable|cheap|low[- ]?cost) (?:web(?:site)? (?:design|development)|seo)\b/i,
            /\b(?:as per|per) (?:our|my) (?:previous|last) (?:conversation|email|discussion)\b/i,
            /\b(?:kindly )?revert (?:back )?(?:to|at your earliest)\b/i,
            /\b(?:outsource|outsourcing|white[- ]?label) (?:your|our) (?:seo|web|development|marketing)\b/i,
            /\bpartner(?:ship)? (?:opportunity|proposal) with\b/i,
            /\bb2b (?:lead[- ]?gen|outreach|data|database|list)\b/i
          ];
          // Disposable / throwaway email domains — strong spam signal.
          var DISPOSABLE_DOMAINS = [
            'mailinator.com','guerrillamail.com','guerrillamail.net','10minutemail.com',
            'tempmail.com','temp-mail.org','temp-mail.io','yopmail.com','throwawaymail.com',
            'trashmail.com','getnada.com','sharklasers.com','maildrop.cc','dispostable.com',
            'mailnesia.com','fakeinbox.com','mohmal.com','mintemail.com','spambog.com',
            'spamgourmet.com','mytemp.email','tmail.ws','tempmail.net','tempmailo.com'
          ];
          // TLDs commonly used for bulk spam outreach.
          var SUSPICIOUS_TLDS = [
            '.top','.xyz','.click','.work','.loan','.gq','.tk','.ml','.cf',
            '.info','.site','.online','.website','.space','.rest','.bid',
            '.trade','.stream','.download','.win','.review'
          ];
          // Free-mail providers — NOT a block. Slight signal only
          // (legit small-biz clients frequently use Gmail, etc.).
          var FREE_MAIL_DOMAINS = [
            'gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com',
            'live.com','icloud.com','msn.com','ymail.com','me.com','proton.me','protonmail.com'
          ];

          function scanOutreachPhrases(text){
            var hits = [];
            if(!text) return hits;
            for(var i = 0; i < OUTREACH_PATTERNS.length; i++){
              var m = text.match(OUTREACH_PATTERNS[i]);
              if(m) hits.push(m[0].toLowerCase().replace(/\s+/g,' ').slice(0, 60));
            }
            return hits;
          }

          function countLinks(text){
            if(!text) return 0;
            var m = text.match(/(https?:\/\/|www\.)[^\s)]+/gi);
            return m ? m.length : 0;
          }

          function emailRiskScan(email){
            var flags = [];
            var score = 0;
            var domain = '';
            if(!email) return { flags: flags, score: score, domain: domain, free_mail: false };
            var at = email.lastIndexOf('@');
            if(at < 0) return { flags: flags, score: score, domain: domain, free_mail: false };
            domain = email.slice(at + 1).toLowerCase();
            if(DISPOSABLE_DOMAINS.indexOf(domain) !== -1){
              flags.push('disposable_email'); score += 50;
            }
            for(var i = 0; i < SUSPICIOUS_TLDS.length; i++){
              if(domain.endsWith(SUSPICIOUS_TLDS[i])){
                flags.push('suspicious_tld:' + SUSPICIOUS_TLDS[i]); score += 25; break;
              }
            }
            var free_mail = FREE_MAIL_DOMAINS.indexOf(domain) !== -1;
            if(free_mail) score += 5; // context-only, not a flag
            return { flags: flags, score: score, domain: domain, free_mail: free_mail };
          }

          function evaluateSpam(data, fillSeconds){
            var flags = [];
            var score = 0;
            var combined = [data.name, data.company, data.message].join(' \u00B7 ');
            var outreach = scanOutreachPhrases(combined);
            if(outreach.length >= 2){ flags.push('outreach_pattern_multi'); score += 55; }
            else if(outreach.length === 1){ flags.push('outreach_pattern'); score += 35; }
            var links = countLinks(data.message);
            if(links >= 3){ flags.push('link_farm'); score += 40; }
            else if(links === 2){ flags.push('multi_link'); score += 15; }
            if(fillSeconds < 3){ flags.push('fill_time_fast'); score += 30; }
            else if(fillSeconds < 6){ flags.push('fill_time_quick'); score += 10; }
            var em = emailRiskScan(data.email);
            flags = flags.concat(em.flags);
            score += em.score;
            // Message too short to be genuine inquiry (but still passed min validation).
            if(data.message && data.message.length < 20){ flags.push('message_terse'); score += 10; }
            // Name looks like a URL — very common in vendor spam "names".
            if(data.name && /https?:\/\/|www\./i.test(data.name)){ flags.push('name_is_url'); score += 35; }
            if(score > 100) score = 100;
            return {
              score: score,
              flags: flags,
              outreach_hits: outreach,
              link_count: links,
              email_domain: em.domain,
              free_mail: em.free_mail,
              route: score >= 60 ? 'quarantine' : 'standard'
            };
          }

          function setError(name, show, message){
            var field = form.querySelector('[name="'+name+'"]').closest('.ra-form__field');
            if(!field) return;
            field.classList.toggle('has-error', !!show);
            if(message){
              var err = field.querySelector('.ra-form__error');
              if(err) err.textContent = message;
            }
          }

          function clearErrors(){
            form.querySelectorAll('.ra-form__field.has-error').forEach(function(f){f.classList.remove('has-error');});
            statusEl.className = 'ra-form__status';
            statusEl.textContent = '';
          }

          function validate(data){
            var ok = true;
            if(!data.name || data.name.length < 2){ setError('name', true, 'Please share your name.'); ok = false; }
            if(!data.email || !emailRe.test(data.email)){ setError('email', true, 'Please share a valid email.'); ok = false; }
            if(!data.message || data.message.length < 4){ setError('message', true, 'A sentence or two is enough to get us started.'); ok = false; }
            return ok;
          }

          function showStatus(kind, msg){
            statusEl.className = 'ra-form__status is-' + kind;
            statusEl.textContent = msg;
          }

          function silentBotSuccess(){
            // Identical UX to a real success — bots get no signal they
            // were caught, so they won't retry with a different payload.
            form.style.display = 'none';
            successEl.classList.add('is-visible');
          }

          form.addEventListener('input', function(e){
            var field = e.target.closest('.ra-form__field');
            if(field && field.classList.contains('has-error')) field.classList.remove('has-error');
          });

          form.addEventListener('submit', function(e){
            e.preventDefault();
            clearErrors();

            var fd = new FormData(form);
            var honeypot = (fd.get('hp_website')||'').toString().trim();
            var fillSeconds = (Date.now() - renderTs) / 1000;

            // --- Hard bot drop on honeypot ---------------------------
            if(honeypot){ silentBotSuccess(); return; }
            var data = {
              name: (fd.get('name')||'').toString().trim(),
              email: (fd.get('email')||'').toString().trim(),
              phone: (fd.get('phone')||'').toString().trim(),
              company: (fd.get('company')||'').toString().trim(),
              message: (fd.get('message')||'').toString().trim()
            };

            if(!validate(data)){
              var firstInvalid = form.querySelector('.has-error :is(input, textarea)');
              firstInvalid.closest('.ra-form__field').scrollIntoView({ block: 'center', behavior: 'instant' });
              firstInvalid.focus({ preventScroll: true });
              return;
            }

            // --- Hard bot drop on impossible fill speed ---------------
            // Checked only once the form is complete, so a visitor who
            // presses Enter too early sees what is missing instead.
            // Nobody types a name, email and message in 1.5 seconds.
            if(fillSeconds < 1.5){ silentBotSuccess(); return; }

            // --- Scored spam evaluation -------------------------------
            // Never blocks at the client. GHL workflow uses this to
            // route high-risk leads to the quarantine pipeline.
            var spam = evaluateSpam(data, fillSeconds);

            // Copy the lead into Reviii (Revelation's CRM) as well. Fire and
            // forget: if Reviii is down or not live yet, nothing changes for
            // the visitor and the email to Blaine still goes out.
            try {
              var reviiiUrl = form.getAttribute('data-reviii') || '';
              if (reviiiUrl && window.fetch) {
                fetch(reviiiUrl, {
                  method: 'POST',
                  mode: 'cors',
                  keepalive: true,
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    name: data.name.slice(0, 200),
                    email: data.email.slice(0, 200),
                    phone: data.phone.slice(0, 40),
                    topic: data.company.slice(0, 120),
                    message: data.message.slice(0, 5000),
                    website: honeypot
                  })
                }).catch(function(){});
              }
            } catch (reviiiErr) {}

            // RA_GO_LIVE_MARKER: this reads the webhook URL set on the
            // <form data-webhook="..."> attribute. See the HTML marker
            // above the form tag for the swap instructions.
            var webhook = form.getAttribute('data-webhook') || '';

            // Payload contract — this is the canonical JSON shape the
            // GHL inbound-webhook workflow expects. If GHL renames any
            // of these fields, rename them here too (and update the
            // RA_GO_LIVE_MARKER HTML comment). Keep the full `spam`
            // object intact — GHL routes on `spam.route` / `spam.score`
            // / `spam.flags`, so stripping any of them regresses the
            // quarantine pipeline.
            // Split display name into first / last while keeping the
            // original `name` intact. GHL contact records expect
            // first_name / last_name; `name` is retained for display +
            // legacy consumers. Single-word names land entirely in
            // first_name with last_name empty.
            var _nameParts = (data.name || '').trim().split(/\s+/).filter(Boolean);
            var _firstName = _nameParts.shift() || '';
            var _lastName = _nameParts.join(' ');

            var payload = {
              first_name: _firstName,
              last_name: _lastName,
              name: data.name,
              email: data.email,
              phone: data.phone,
              company: data.company,
              message: data.message,
              source: 'revelationagency.com — Home Contact Form',
              page_url: window.location.href,
              referrer: document.referrer || '',
              submitted_at: new Date().toISOString(),
              fill_seconds: Math.round(fillSeconds * 10) / 10,
              spam_route: (spam && spam.route) || 'standard',
              user_agent: navigator.userAgent || '',
              spam: spam
            };

            submitBtn.disabled = true;
            submitBtn.classList.add('is-loading');
            submitLabel.textContent = 'Sending';

            // RA_GO_LIVE_MARKER: honest fallback. If the form somehow
            // loads without a webhook attribute, surface a clean error
            // rather than silently dropping the submission. The live
            // URL is wired on the <form data-webhook="..."> attribute.
            if(!webhook){
              setTimeout(function(){
                submitBtn.disabled = false;
                submitBtn.classList.remove('is-loading');
                submitLabel.textContent = originalLabel;
                showStatus('error', "We couldn't deliver that just yet — our web form is still coming online. Email connect@revelationagency.com or start a growth conversation to choose a time.");
              }, 400);
              return;
            }

            // Quarantine-route submissions still POST to GHL — the
            // website never silently drops them. GHL decides routing
            // based on `spam_route` / `spam.*`.
            fetch(webhook, {
              method: 'POST',
              mode: 'cors',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            }).then(function(resp){
              if(!resp.ok){
                // Log non-2xx quietly but keep the user's fast-success
                // UX — GHL can still capture via alt channels and we
                // don't want to block a lead on a transient 5xx.
                console.warn('[ra-form] webhook non-2xx', resp.status);
                throw new Error('Network response was not OK ('+resp.status+')');
              }
              form.style.display = 'none';
              successEl.classList.add('is-visible');
              if(window.raTrack && spam.route === 'standard') window.raTrack('lead');
              successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              // Post-send: bounce quarantine-route leads to a generic
              // thank-you (stay on page), real leads to the scheduler.
              try { sessionStorage.setItem('ra_lead_name', data.name || ''); } catch(e){}
              if(spam.route === 'standard'){
                setTimeout(function(){
                  window.location.href = '/booking?src=home-form&name=' + encodeURIComponent(data.name || '');
                }, 1400);
              }
              // Quarantine-route leads: no scheduler redirect. GHL
              // workflow decides whether to surface them manually.
            }).catch(function(err){
              submitBtn.disabled = false;
              submitBtn.classList.remove('is-loading');
              submitLabel.textContent = originalLabel;
              showStatus('error', "We couldn't send that message. Try again, email connect@revelationagency.com, or call (559) 201-7039.");
              console.error('[ra-form]', err);
            });
          });
        })();
