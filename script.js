
      // ── LOGO ──
      const LOGO =
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wgARCAH0AfQDASIAAhEBAxEB/8QAGwABAAIDAQEAAAAAAAAAAAAAAAUGAQMEAgf/xAAZAQEAAwEBAAAAAAAAAAAAAAAAAQIDBAX/2gAMAwEAAhADEAAAArUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4oYs2mlcRc+Ksid0xAk0YJXbCiw9dTF67fnGw+iKdMEy8ewAAAAAAAAAAAAAAAAAAABiNrBY6/HAAAAAAAAADZOV8fQOj5zPlna9gAAAAAAAAAAAAAAAAOE6qtG8wAAAAAAAAAAAAB0WumD6Qq9mPQAAAAAAAAAAAAABCnuo+cAAAAAAAAAAAAAAACUix9E2Ua6G0AAAAAAAAAAAA4Tmp/rwAAAAAAAAAAAAAAAAAJGOH0X3ULeAAAAAAAAAAAa6JJQgAAAAAAAAAAAAAAAAAAAtNW9H0Zx9gAAAAAAAAAjZGjHCA3TxW1kFbWQVtZBW1jrgAAAAAAAAAAAAAABJXb5vcSXAAAAAAAABEU6QjwAAAAAzuTodfqbcTs8RHM9eVQBkwyMMjDIwyMMjDOAAAAB28Q+j5i5QAAAAAAAcXbWSugAAANs1OkbIdS/UyW1AAxo6MRETHWKu045C11S11xAAAAAePYjoS2CiJqFAAAJi4fOfoRsAAAAAAAol1+egAADbqnp027WNO7ImQBgyxkA012xV3PkkLXVLXXnAAPPg2tQ2tewAAxT7jBECAABcadPFqAAAAAABFUyz1gAAA65zh7tO7ItqBiN8xlOXbqKc2enlJsG+tWLTs812xV2uUha6pa684AEDBTsEAJ+A7i2gAQ8xAkEAAB38Hs+isZAAAAAAKpBS8QAADJYtpr6QTOMZ0RED5MvNHs8NhOvu5SeyP9+CQtdUtaoAEFB3kUZeRR7DLgABTpGEAAAAPoO/i7QAAAAAClRknGAADZr2Jsg29IBzdPNFYAZecn4Cftv0jTsA012xV3PkkLXVLXXnAAAAAA1Vm1+SjJyDAAAALvIxskAAAAAAUyKmoUAAZwLPnVt19MJNG5EVh78Zean4CRnaXRq/TIo7tmcV2xV2nPIWuqWuvOABy8vLBFnVgWfrpvovLVtAFasvGVAAAAF4kOTrAAAAAAKxXrZUwAACb7IaZ07si2oEbE2jhpzQrq005tbb0p5LF426dmqu2Ku1xkLXVLXXnAAgYKyxRHpAR6Q7SV6QAYz7KCmsEMmRDJkQyZ2Fo9gAAAAABw0X6P88NYAD12nDYYzpnWQbmnZpE2AAAA012xV3PkkLXVLXXnAAAAAAAdXL0G0AAAAAAAAAACnXGGKgADpv8AQL+AAQWvh3ad3Sxm2oA1mzHFH1y74YpySFrqVnim5pG5pG5pG5pG5pG5p8nQi4ck5OlW4mnMOlzDpcw6WjeAAAAAAAPHsfO9dgr4B03+gX8AA+f8/bLlc29lgTVcS2lMZrs3KrBrJwEUsXMQyx7CsLPgrKbwQqz8hBproK6kJYrLtnCrJrcV9YN5WE5BgA9FksWncAAAAAAAAc9B+jVgrwOm/wBAv4ABRp2t85ZpSii0ckELV4rAs/DD4LJmtC5cdZFq6aYLNmsCw99PE901gSsvUxOeoET3RWRZddeFxpwAJ+EvpvAAAAAAAAA17B8/57nTDpv9Av4AB8/5+jnAABJEa97DQko4w7/BxvfeRrd0HC7dBpSkceHTvI8AAAAkCYsGMgAAAAAAAAACr2jyUK/1S1gAHz/n6OcAAAAAAAAAAAAAAHo93rlkwAAAAAAAAAAADz6AAD5/z9HOAAAAAAAAAAAAADItyZAAAAAAAAAAAAAAAAPn/P0c4AAAAAAAAAAAAJA5Lh09QAAAAAAAAAAAAAAAABTYn6REFOdvEAAAAAAAAAD0edk1YyGn8gAAAAAAAAAAAAAAAAAADEZKCnxP0bWfO1xjCBd/GeAAADoOdLSJWOu4dpXZzcAAAAAAAAAAAAAAAAAAAAAAAAGMjRp7RHYkhH7esePYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/2gAMAwEAAgADAAAAIQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBEIIAMBCAAAAAAAAAAAAAAAAAAAAAGAIAAAAAAAAMCAAAAAAAAAAAAAAAAAAGIAAAAAAAAAAAABBAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAADAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAFCAAAAAAAAACICAAAAAAAAAAAAAAAAAAAJAAAAAAAAACAAAAADCCyADDDDDDAAAAAEKAAAAAAAFIAAAEbwAQZyfPPPPPPLAAAACAAAAAAABAAADJwQRSQavPPNPPPPKAAABAAAAAAAAAAAPgQecUnavPPAANPPPAAAACAAAAAAIAABAwfgBQA6/PPHPPPOEAAAAAAAAAAAIAAAAQQAFQQavPPPPPPHAAAAAKAAAAAAAAAEKgSwAgsavPPEMJPPLAAAAKAAAAAAKAAAFwQZRz5KvPPAAAPPLJDDHIAAAAAABAABCjiAQQQavPPPPPPPKAAAAAAAAAAAEAAAAAFyQREAPPPPPPOPAAAACAAAAAAAAKAAAAIKEmRDCDCBBAABACABAAAAAAAAAMAAAAHAIEFKIIBEJGMJCAABAAAAAAAAAABAAAKAABDCCDCABDAAAABAAAAAAAAAAABAAAKAAEAAAEEIIAAAAAIAAAAAAAAAAAAIAAKAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAKAAAAAAAAAAAABKAAAAAAAAAAAAAAAAAJCAAAAAAAAABCAAAAAAAAAAAAAAAAAAAAMEBAAAADBCAAAAAAAAAAAAAAAAAAAAAAAAAEAMMIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACAAMAAAAQ8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888884ccsMsow8888888888888888888884Mc88888888s8888888888888888884Mc88888888888848888888888888888c888888888888888sY8888888888884c888888888888888888Q88888888888U8888888888888888888o8888888888oc88888888888888888888I888888888c88888y0y984wwwww88888s088888888c8882dBAAW8U88888840888888888884888jHAAAIA9U88ww888s888s8888888U8889AAVvtW9U88U8c88o88888888888c885jA7d4+veU888c888888880888888088qAAX8rAA9U888888s08888c888888U88tqAK1+D39U88kMI88o8888888888808889AAT5yO9U88c84U88Qwwwc888888w888OEBAAAA9U8888888o88888888888s88888fAAEScc8888840s8888888888880888886wq08w4w84ww88888U88888888c88888c8cAc8cc88scoUc8g88888888884888888888084ww488888c88888888888088888s888s88888884M888888888888888888888888888888c888888888888888888888888888888c88888888888888888Q088888888888c8888888888888888888s808888040M8888888888888888888888888sc8c88888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888/8QAJhEAAgEDAwMFAQEAAAAAAAAAAQIAAxExBBBAEhNRICEyQXGAYf/aAAgBAgEBPwD+SgpOBO0/iGm4+pa3Lp0WqfkSgi/XoKg5moQIR08mjT7jf5AABYerVZHJ06dKfu9auQelYSTmKxXBlCr3BY5mqyOSBYW2Y2BOwF50nxFLobrHZm+XIXO9T4nbS/I76rI5INxfZhcWhFpp3CMS079PzFqK5spmqyOTQbqQb1qBY9SwowyItNmwJRo9sXOZqsjk0KnQ3vidxfPq1WRy6dVGFr7k2zH1CLj3lSoahueYGIxOtvMJJz/On//EADQRAAIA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";

      // ── SCROLL ──
      function scrollToSection(id) {
        document.getElementById(id).scrollIntoView({ behavior: "smooth" });
      }
      function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      // ── TOAST ──
      function toast(msg, duration = 3000) {
        const t = document.getElementById("toast");
        t.textContent = msg;
        t.classList.add("show");
        setTimeout(() => t.classList.remove("show"), duration);
      }

      function closeAnnouncementPopup() {
        const popup = document.getElementById("announcementPopup");
        if (popup) popup.classList.remove("show");
      }

      function showAnnouncementPopup() {
        try {
          const content = JSON.parse(
            localStorage.getItem("gbenAdminContent") || "null",
          );
          if (!content || !content.announcement) return;
          if (!content.updatedAt) {
            content.updatedAt = Date.now();
            localStorage.setItem("gbenAdminContent", JSON.stringify(content));
          }

          const savedAt = Number(content.updatedAt || Date.now());
          const expiresAt = savedAt + 10 * 60 * 1000;
          if (Date.now() > expiresAt) return;

          const popup = document.getElementById("announcementPopup");
          const text = document.getElementById("announcementPopupText");
          if (!popup || !text) return;

          text.textContent = content.announcement;
          popup.classList.add("show");

          const remaining = expiresAt - Date.now();
          if (remaining > 0) {
            setTimeout(() => popup.classList.remove("show"), remaining);
          }
        } catch (e) {
          console.warn("Could not show announcement popup", e);
        }
      }

      function getSavedSiteConfig() {
        try {
          return (
            JSON.parse(localStorage.getItem("gbenPublicConfig") || "null") ||
            JSON.parse(localStorage.getItem("gbenAdminConfig") || "null")
          );
        } catch (e) {
          try {
            return JSON.parse(localStorage.getItem("gbenAdminConfig") || "null");
          } catch (err) {
            return null;
          }
        }
      }

      function getWhatsAppNumber() {
        const saved = getSavedSiteConfig();
        return (saved && saved.whatsapp) || "2347042090614";
      }

      function openWhatsApp(text) {
        window.open(
          "https://wa.me/" + getWhatsAppNumber() + "?text=" + text,
          "_blank",
        );
      }

      function openMail(email, subject, body) {
        const mailto =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body);
        window.location.href = mailto;
      }

      function applySavedSiteConfig() {
        try {
          const saved = getSavedSiteConfig();
          if (!saved) return;

          const phone1 = document.getElementById("contactPhone1");
          const phone2 = document.getElementById("contactPhone2");
          const wa = document.getElementById("contactWhatsApp");
          const heroText = document.getElementById("heroText");
          const heroBadge = document.getElementById("heroBadge");
          const officeAddress = document.getElementById("officeAddress");
          const announcementBanner =
            document.getElementById("announcementBanner");
          const content = JSON.parse(
            localStorage.getItem("gbenAdminContent") || "null",
          );
          const footerPhone1 = document.getElementById("footerPhone1");
          const footerPhone2 = document.getElementById("footerPhone2");
          const footerWa = document.getElementById("footerWa");

          if (phone1) phone1.textContent = saved.phone1 || phone1.textContent;
          if (phone2) phone2.textContent = saved.phone2 || phone2.textContent;
          if (wa) {
            wa.href = "https://wa.me/" + getWhatsAppNumber();
            wa.textContent = saved.phone1 || wa.textContent;
          }
          const emailLink = document.getElementById("contactEmailLink");
          const emailItem = document.getElementById("contactEmailItem");
          const footerEmailLink = document.getElementById("footerEmailLink");
          const footerEmailItem = document.getElementById("footerEmailItem");
          const supportEmail = (saved && saved.supportEmail) || "support@gbens.com";
          if (emailLink) {
            emailLink.href = "mailto:" + supportEmail;
            emailLink.textContent = supportEmail;
          }
          if (emailItem) {
            emailItem.style.display = supportEmail ? "block" : "none";
          }
          if (footerEmailLink) {
            footerEmailLink.href = "mailto:" + supportEmail;
            footerEmailLink.textContent = "✉️ " + supportEmail;
          }
          if (footerEmailItem) {
            footerEmailItem.style.display = supportEmail ? "list-item" : "none";
          }
          if (heroText)
            heroText.textContent = saved.headline || heroText.textContent;
          if (heroBadge)
            heroBadge.textContent = saved.headline || heroBadge.textContent;
          if (officeAddress)
            officeAddress.textContent =
              saved.address || officeAddress.textContent;
          if (announcementBanner) {
            const announcement =
              (content && content.announcement) ||
              "New updates are available for students and applicants.";
            announcementBanner.textContent = announcement;
            announcementBanner.style.display = "inline-flex";
          }
          if (footerPhone1)
            footerPhone1.href = "tel:" + (saved.phone1 || "07042090614");
          if (footerPhone2)
            footerPhone2.href = "tel:" + (saved.phone2 || "08105813824");
          if (footerWa) footerWa.href = "https://wa.me/" + getWhatsAppNumber();

          // Apply service images and descriptions if provided
          try {
            const services = (saved && saved.services) || {};
            document.querySelectorAll('.service-card').forEach(card => {
              const key = card.getAttribute('data-service');
              if (!key) return;
              const svc = services[key] || {};
              const img = card.querySelector('img.service-img');
              const p = card.querySelector('p');
              if (svc.image && img) { img.src = svc.image; img.style.display = ''; }
              else if (img) { img.style.display = 'none'; }
              if (svc.desc && p) p.textContent = svc.desc;
            });
          } catch (e) { console.warn('apply service images error', e); }
        } catch (e) {
          console.warn("Could not apply saved site config", e);
        }
      }

      function renderServiceOptions() {
        const saved = getSavedSiteConfig();
        const prices = (saved && saved.prices) || {
          admission: 2000,
          registration: 1500,
          processing: 2500,
          nerd: 2000,
          form: 1000,
          verify: 1500,
        };

        const options = [
          ["School Admission — ₦" + prices.admission, String(prices.admission)],
          [
            "School Registration — ₦" + prices.registration,
            String(prices.registration),
          ],
          [
            "Admission Processing — ₦" + prices.processing,
            String(prices.processing),
          ],
          ["NERD Registration — ₦" + prices.nerd, String(prices.nerd)],
          ["Form Procurement — ₦" + prices.form, String(prices.form)],
          ["Document Verification — ₦" + prices.verify, String(prices.verify)],
        ];

        const payService = document.getElementById("payService");
        if (payService) {
          payService.innerHTML = options
            .map(
              ([label, value]) => `<option value="${value}">${label}</option>`,
            )
            .join("");
          payService.insertAdjacentHTML(
            "afterbegin",
            '<option value="">Select a service...</option>',
          );
          payService.value = "";
        }
      }

      function bindServiceCardClicks() {
        const priceMap = {
          admission: "School Admission",
          registration: "School Registration",
          processing: "Admission Processing",
          nerd: "NERD Registration",
          form: "Form Procurement",
          verify: "Document Verification",
        };

        document.querySelectorAll('.service-card').forEach((card) => {
          const key = card.getAttribute('data-service');
          card.onclick = () => {
            const saved = getSavedSiteConfig();
            const prices = (saved && saved.prices) || {};
            const payService = document.getElementById('payService');
            const payAmount = document.getElementById('payAmount');
            const price = prices[key] || 0;
            if (payService) {
              payService.value = String(price);
            }
            if (payAmount) {
              payAmount.value = String(price);
            }
            const label = priceMap[key] || '';
            if (label && payService) {
              const option = Array.from(payService.options).find(
                (opt) => opt.textContent.includes(label),
              );
              if (option) option.selected = true;
            }
          };
        });
      }

      function updateAdminSyncSummary() {
        const users = JSON.parse(localStorage.getItem('gbenAdminUsers') || '[]');
        const tasks = JSON.parse(localStorage.getItem('gbenAdminTasks') || '[]');
        const activity = JSON.parse(localStorage.getItem('gbenAdminActivity') || '[]');
        const userCountEl = document.getElementById('adminSummaryUsersCount');
        const taskCountEl = document.getElementById('adminSummaryTasksCount');
        const pendingCountEl = document.getElementById('adminSummaryPendingCount');
        const activityEl = document.getElementById('adminSummaryActivity');

        if (userCountEl) userCountEl.textContent = String(users.length);
        if (taskCountEl) taskCountEl.textContent = String(tasks.length);
        if (pendingCountEl)
          pendingCountEl.textContent = String(
            tasks.filter((task) => task.status !== 'Completed').length,
          );
        if (activityEl)
          activityEl.textContent =
            (activity[0] && activity[0].text) || 'Waiting for admin updates...';
      }

      // ── MODALS ──
      function openModal(id) {
        document.getElementById(id).classList.add("open");
        document.body.style.overflow = "hidden";
      }
      function closeModal(id) {
        document.getElementById(id).classList.remove("open");
        document.body.style.overflow = "";
      }
      function switchModal(from, to) {
        closeModal(from);
        setTimeout(() => openModal(to), 200);
      }
      document.querySelectorAll(".modal-overlay").forEach((m) =>
        m.addEventListener("click", (e) => {
          if (e.target === m) closeModal(m.id);
        }),
      );

      // ── AUTH ──
      let currentUser = null;
      function doLogin() {
        const e = document.getElementById("loginEmail").value.trim();
        const p = document.getElementById("loginPass").value.trim();
        if (!e || !p) {
          toast("⚠️ Please fill in all fields");
          return;
        }
        // Simulate login
        currentUser = { name: e.includes("@") ? e.split("@")[0] : e };
        updateUserUI();
        closeModal("loginModal");
        toast("✅ Welcome back! You are logged in.");
      }
      function doRegister() {
        const fn = document.getElementById("regFirst").value.trim();
        const ln = document.getElementById("regLast").value.trim();
        const em = document.getElementById("regEmail").value.trim();
        const ph = document.getElementById("regPhone").value.trim();
        const sv = document.getElementById("regService").value;
        const ps = document.getElementById("regPass").value.trim();
        if (!fn || !ln || !em || !ph || !ps) {
          toast("⚠️ Please fill all required fields");
          return;
        }
        currentUser = { name: fn };
        // Persist user to admin users so admin can track registrations
        try {
          const adminUsers = JSON.parse(localStorage.getItem('gbenAdminUsers') || '[]');
          const newUser = {
            id: 'u' + Date.now(),
            name: fn + ' ' + ln,
            email: em,
            phone: ph,
            service: sv,
            createdAt: new Date().toISOString(),
            role: 'user',
            notes: ''
          };
          adminUsers.push(newUser);
          localStorage.setItem('gbenAdminUsers', JSON.stringify(adminUsers));
          // add simple activity log
          const acts = JSON.parse(localStorage.getItem('gbenAdminActivity') || '[]');
          acts.unshift({ text: 'New registration: ' + newUser.name + ' (' + newUser.email + ')', time: new Date().toLocaleString() });
          localStorage.setItem('gbenAdminActivity', JSON.stringify(acts));
        } catch (e) { console.warn('save user failed', e); }
        updateUserUI();
        closeModal("registerModal");
        toast(
          "🎉 Account created! Welcome to G.BEN COMMUNICATION, " + fn + "!",
        );
        // Auto-send WhatsApp notification
        const msg = encodeURIComponent(
          "Hello G.BEN COMMUNICATION! I just registered.\nName: " +
            fn +
            " " +
            ln +
            "\nEmail: " +
            em +
            "\nPhone: " +
            ph +
            "\nService: " +
            sv,
        );
        setTimeout(() => openWhatsApp(msg), 1500);
      }
      function updateUserUI() {
        if (currentUser) {
          document.getElementById("navAuth").style.display = "none";
          const us = document.getElementById("userStatus");
          us.classList.add("visible");
          document.getElementById("userName").textContent = currentUser.name;
          document.getElementById("userInitial").textContent =
            currentUser.name[0].toUpperCase();
        }
      }
      function logout() {
        currentUser = null;
        document.getElementById("navAuth").style.display = "flex";
        document.getElementById("userStatus").classList.remove("visible");
        toast("👋 Logged out successfully.");
      }

      // ── PAYSTACK ──
      function getPaystackKey() {
        const saved = JSON.parse(
          localStorage.getItem("gbenAdminConfig") || "null",
        );
        const key =
          (saved && saved.paystackKey) ||
          localStorage.getItem("gbenPaystackKey") ||
          "";
        return key.trim();
      }

      function simulatePayment(name, amount, reference) {
        toast(
          "✅ Demo payment received. Your receipt will be sent to WhatsApp.",
        );
        const msg = encodeURIComponent(
          "Hello G.BEN COMMUNICATION!\nDemo payment confirmed ✅\nName: " +
            name +
            "\nAmount: ₦" +
            amount +
            "\nRef: " +
            reference,
        );
        setTimeout(() => openWhatsApp(msg), 800);
      }

      function payWithPaystack() {
        const name = document.getElementById("payName").value.trim();
        const email = document.getElementById("payEmail").value.trim();
        const phone = document.getElementById("payPhone").value.trim();
        const amount =
          parseInt(document.getElementById("payAmount").value) ||
          parseInt(document.getElementById("payService").value) ||
          0;
        if (!name || !email || !amount) {
          toast("⚠️ Please fill Name, Email and Amount");
          return;
        }
        if (amount < 100) {
          toast("⚠️ Minimum payment is ₦100");
          return;
        }

        const key = getPaystackKey();
        const reference = "GBEN_" + Math.floor(Math.random() * 1000000000);

        if (
          typeof PaystackPop !== "undefined" &&
          key &&
          !key.includes("REPLACE") &&
          key.startsWith("pk_")
        ) {
          var handler = PaystackPop.setup({
            key: key,
            email: email,
            amount: amount * 100,
            currency: "NGN",
            ref: reference,
            metadata: { name: name, phone: phone },
            onClose: function () {
              toast("Payment window closed.");
            },
            callback: function (response) {
              toast("✅ Payment successful! Ref: " + response.reference);
              const msg = encodeURIComponent(
                "Hello G.BEN COMMUNICATION!\nPayment confirmed ✅\nName: " +
                  name +
                  "\nAmount: ₦" +
                  amount +
                  "\nRef: " +
                  response.reference,
              );
              setTimeout(() => openWhatsApp(msg), 1000);
            },
          });
          handler.openIframe();
          return;
        }

        toast(
          "🧪 Demo payment mode is active. Replace the key in the admin panel to go live with Paystack.",
        );
        setTimeout(() => simulatePayment(name, amount, reference), 700);
      }

      // Auto-fill amount from service
      const payServiceEl = document.getElementById("payService");
      if (payServiceEl) {
        payServiceEl.addEventListener("change", function () {
          if (this.value)
            document.getElementById("payAmount").value = this.value;
        });
      }

      // ── FAQ ──
      function toggleFaq(el) {
        const item = el.parentElement;
        const wasOpen = item.classList.contains("open");
        document
          .querySelectorAll(".faq-item")
          .forEach((i) => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      }

      // ── ASK QUESTION ──
      function sendQuestion() {
        const n = document.getElementById("askName").value.trim();
        const p = document.getElementById("askPhone").value.trim();
        const q = document.getElementById("askQ").value.trim();
        if (!n || !q) {
          toast("⚠️ Please enter your name and question");
          return;
        }
        const msg = encodeURIComponent(
          "Hello G.BEN COMMUNICATION!\n\nI have a question:\n\nName: " +
            n +
            "\nPhone: " +
            p +
            "\n\nQuestion: " +
            q,
        );
        openWhatsApp(msg);
        toast("✅ Opening WhatsApp with your question!");
        document.getElementById("askName").value = "";
        document.getElementById("askPhone").value = "";
        document.getElementById("askQ").value = "";
      }

      // ── CONTACT FORM ──
      function sendContact() {
        const n = document.getElementById("cName").value.trim();
        const p = document.getElementById("cPhone").value.trim();
        const s = document.getElementById("cService").value;
        const m = document.getElementById("cMsg").value.trim();
        if (!n || !m) {
          toast("⚠️ Please fill your name and message");
          return;
        }
        const body =
          "Hello G.BEN COMMUNICATION!\n\nFull Name: " +
          n +
          "\nPhone: " +
          p +
          "\nService: " +
          s +
          "\nMessage: " +
          m;
        const saved = getSavedSiteConfig() || {};
        const email = saved.supportEmail || "";
        if (email) {
          openMail(email, "New website inquiry", body);
          toast("✅ Opening your email client!");
        } else {
          openWhatsApp(encodeURIComponent(body));
          toast("✅ Opening WhatsApp!");
        }
      }

      // ── COPY TEXT ──
      function copyText(text, msg) {
        navigator.clipboard
          .writeText(text)
          .then(() => toast("📋 " + msg))
          .catch(() => toast("Account No: " + text));
      }

      // ── LIVE SYNC ──
      applySavedSiteConfig();
      showAnnouncementPopup();
      renderServiceOptions();
      bindServiceCardClicks();
      updateAdminSyncSummary();
      window.addEventListener("storage", () => {
        applySavedSiteConfig();
        showAnnouncementPopup();
        renderServiceOptions();
        bindServiceCardClicks();
        updateAdminSyncSummary();
        // sync theme when admin updates it
        applySavedTheme();
      });
      window.addEventListener("message", (event) => {
        if (
          event.data &&
          (event.data.type === "GBEN_SITE_SYNC" || event.data.type === "GBEN_SETTINGS_SYNC")
        ) {
          applySavedSiteConfig();
          showAnnouncementPopup();
          renderServiceOptions();
          bindServiceCardClicks();
          updateAdminSyncSummary();
          applySavedTheme();
        }
      });

      // Motivation quotes
      const MOT_QUOTES = [
        "Believe you can and you're halfway there.",
        "A young man driven by many motivation but choose one always.(G.BEN)",
        "Your potential is endless — start now.",
        "Progress, not perfection.",
        "Dreams don't work unless you do.",
        "Turn setbacks into comebacks.",
        "Consistency compounds over time.",
        "Focus on what you can control.",
        "Be the energy you want to attract.",
        "Courage creates opportunities.",
        "Learn, adapt, and keep going.",
        "Your effort matters more than luck.",
        "Small wins build big momentum.",
        "Start where you are. Use what you have.",
        "Make today count.",
      ];

      // create motivation popup element
      const motPopup = document.createElement('div');
      motPopup.className = 'motivation-popup';
      motPopup.id = 'motivationPopup';
      motPopup.innerHTML = '<img id="motImg" src="" alt="" /><div style="flex:1"><div class="quote" id="motQuote"></div><div class="muted" id="motTimer" style="margin-top:6px;font-size:0.9rem"></div></div><button class="close-btn" id="motClose">✕</button>';
      document.body.appendChild(motPopup);

      let motIndex = 0;
      let motTimeout = null;
      function showMotivation(i){
        const idx = (typeof i === 'number') ? i % MOT_QUOTES.length : motIndex;
        motIndex = idx;
        const quote = MOT_QUOTES[motIndex] || '';
        document.getElementById('motQuote').textContent = quote;
        const content = JSON.parse(localStorage.getItem('gbenAdminContent') || '{}') || {};
        const img = document.getElementById('motImg');
        if (content.motImage) { img.src = content.motImage; img.style.display = 'block'; }
        else { img.style.display = 'none'; }
        const popup = document.getElementById('motivationPopup');
        popup.classList.add('show');
        let remaining = 30;
        document.getElementById('motTimer').textContent = 'Closes in ' + remaining + 's';
        clearInterval(motPopup._tick);
        motPopup._tick = setInterval(()=>{ remaining--; if (remaining<=0) clearInterval(motPopup._tick); document.getElementById('motTimer').textContent = 'Closes in ' + remaining + 's'; },1000);
        clearTimeout(motTimeout);
        motTimeout = setTimeout(()=>{ popup.classList.remove('show'); clearInterval(motPopup._tick); motIndex = (motIndex+1)%MOT_QUOTES.length; }, 30000);
      }
      document.getElementById('motClose').addEventListener('click', ()=>{ document.getElementById('motivationPopup').classList.remove('show'); clearTimeout(motTimeout); clearInterval(motPopup._tick); });

      // show first quote on load
      showMotivation(0);

      // every 30s, show next quote (in case page stays open)
      setInterval(()=>{ showMotivation(motIndex+1); }, 30000);

      // update motivation image when admin updates content
      window.addEventListener('storage', (e)=>{
        if (e.key === 'gbenAdminContent' || e.key === 'gbenPublicConfig'){
          // refresh current popup image if visible
          const popup = document.getElementById('motivationPopup');
          if (popup && popup.classList.contains('show')) showMotivation(motIndex);
        }
      });

      // Theme helpers
      function applySavedTheme() {
        try {
          const theme = localStorage.getItem("gbenTheme") || "light";
          if (theme === "dark") document.documentElement.classList.add("dark-mode");
          else document.documentElement.classList.remove("dark-mode");
          const btn = document.getElementById("themeToggle");
          if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
        } catch (e) {
          console.warn("applySavedTheme error", e);
        }
      }

      function toggleTheme() {
        const isDark = document.documentElement.classList.toggle("dark-mode");
        const theme = isDark ? "dark" : "light";
        localStorage.setItem("gbenTheme", theme);
        const btn = document.getElementById("themeToggle");
        if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
        // notify other tabs
        try {
          localStorage.setItem("gbenThemeSync", Date.now());
        } catch (e) {}
      }

      document.getElementById('refreshSiteBtn').addEventListener('click', function(){
        location.reload();
      });

      // apply on load
      applySavedTheme();

      // listen for theme changes from other tabs
      window.addEventListener("storage", (e) => {
        if (e && e.key === "gbenRefresh") {
          try {
            location.reload();
            return;
          } catch (err) {}
        }
        applySavedSiteConfig();
        showAnnouncementPopup();
        renderServiceOptions();
      });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.style.opacity = "1";
              e.target.style.transform = "translateY(0)";
            }
          });
        },
        { threshold: 0.1 },
      );
      document
        .querySelectorAll(
          ".service-card,.team-card,.mot-card,.chapter,.faq-item",
        )
        .forEach((el) => {
          el.style.opacity = "0";
          el.style.transform = "translateY(18px)";
          el.style.transition = "opacity 0.5s ease,transform 0.5s ease";
          observer.observe(el);
        });
    
