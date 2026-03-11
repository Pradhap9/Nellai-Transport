const routeData = {
    chennai: {
        title: "Tirunelveli to Chennai",
        description: "Fast-moving corridor for general goods, retail stock, and business supplies with flexible dispatch support.",
        lane: "Tamil Nadu long-haul",
        bestFor: "General cargo, industrial supplies",
        support: "Quote confirmation and dispatch planning"
    },
    madurai: {
        title: "Tirunelveli to Madurai",
        description: "Useful for short and medium-haul dispatches, dealer supply movement, and same-region business transport.",
        lane: "Southern Tamil Nadu route",
        bestFor: "Agri goods, distribution stock",
        support: "Flexible scheduling and quick turnaround"
    },
    coimbatore: {
        title: "Tirunelveli to Coimbatore",
        description: "Suitable for industrial shipments, wholesale stock transfer, and recurring cargo movement.",
        lane: "Western Tamil Nadu business lane",
        bestFor: "Industrial cargo, machine parts",
        support: "Regular business dispatch support"
    },
    bangalore: {
        title: "Tirunelveli to Bangalore",
        description: "Interstate route for commercial goods, business inventory, and manufacturing-related dispatches.",
        lane: "Tamil Nadu to Karnataka",
        bestFor: "Commercial loads, industrial deliveries",
        support: "Owner-level coordination for interstate movement"
    },
    hyderabad: {
        title: "Tirunelveli to Hyderabad",
        description: "Long-haul support for time-sensitive business transport and interstate supply requirements.",
        lane: "South to Central India",
        bestFor: "Industrial and wholesale cargo",
        support: "Trip planning with route updates"
    },
    mumbai: {
        title: "Tirunelveli to Mumbai",
        description: "All-India permit coverage for longer-distance transport to major trade and warehouse locations.",
        lane: "South to West India",
        bestFor: "Bulk cargo, business consignments",
        support: "Long-haul transport booking and dispatch confirmation"
    },
    delhi: {
        title: "Tirunelveli to Delhi",
        description: "Nationwide route coverage for planned interstate movement and special cargo arrangements.",
        lane: "South to North India",
        bestFor: "Pan-India business movement",
        support: "Advance scheduling and permit-ready transport"
    }
};

const testimonials = [
    {
        quote: "Reliable transport service from Tirunelveli. Goods delivered safely and on time. Communication was clear throughout the trip.",
        name: "M. Suresh, Building Materials Supplier"
    },
    {
        quote: "We use this service for regular loads to Chennai and Coimbatore. Good follow-up and dependable delivery support.",
        name: "R. Natarajan, Industrial Components Dealer"
    },
    {
        quote: "Affordable rates and practical handling. The owner responds directly, which makes booking easier for urgent consignments.",
        name: "K. Ahamed, Agro Products Trader"
    }
];

const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const routePills = document.getElementById("routePills");
const routeDetail = document.getElementById("routeDetail");
const yearNode = document.getElementById("year");
const quoteForm = document.getElementById("quote-form");
const formNote = document.getElementById("formNote");
const videoModal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const videoClose = document.getElementById("videoClose");
const videoBackdrop = document.getElementById("videoBackdrop");
const videoButtons = [
    document.getElementById("videoTrigger"),
    document.getElementById("videoTriggerSecondary")
].filter(Boolean);
const testimonialCard = document.getElementById("testimonialCard");
const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");

let testimonialIndex = 0;
let videoLoaded = false;

if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}

if (routePills && routeDetail) {
    routePills.addEventListener("click", (event) => {
        const button = event.target.closest(".route-pill");
        if (!button) return;

        const details = routeData[button.dataset.route];
        if (!details) return;

        routePills.querySelectorAll(".route-pill").forEach((pill) => pill.classList.remove("active"));
        button.classList.add("active");
        routeDetail.innerHTML = `
            <h3>${details.title}</h3>
            <p>${details.description}</p>
            <ul>
                <li><strong>Typical lane:</strong> ${details.lane}</li>
                <li><strong>Best for:</strong> ${details.bestFor}</li>
                <li><strong>Support:</strong> ${details.support}</li>
            </ul>
        `;
    });
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.16 });

document.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const target = Number(node.dataset.counter || "0");
        const suffix = target === 98 ? "%" : "+";
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));

        const timer = window.setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                window.clearInterval(timer);
            }
            node.textContent = `${current}${suffix}`;
        }, 28);

        counterObserver.unobserve(node);
    });
}, { threshold: 0.5 });

document.querySelectorAll("[data-counter]").forEach((node) => counterObserver.observe(node));

function openVideoModal() {
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");

    if (!videoLoaded) {
        videoFrame.innerHTML = `
            <iframe
                src="https://www.youtube.com/embed/vhvu80Y0ri4?autoplay=1&rel=0"
                title="Transport truck video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        `;
        videoLoaded = true;
    }

    document.body.style.overflow = "hidden";
}

function closeVideoModal() {
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    videoFrame.innerHTML = "";
    videoLoaded = false;
    document.body.style.overflow = "";
}

videoButtons.forEach((button) => button.addEventListener("click", openVideoModal));
document.querySelectorAll(".floating-play").forEach((button) => button.addEventListener("click", openVideoModal));

if (videoClose) videoClose.addEventListener("click", closeVideoModal);
if (videoBackdrop) videoBackdrop.addEventListener("click", closeVideoModal);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && videoModal.classList.contains("open")) {
        closeVideoModal();
    }
});

function renderTestimonial(index) {
    const item = testimonials[index];
    testimonialCard.innerHTML = `
        <p class="testimonial-quote">${item.quote}</p>
        <strong class="testimonial-name">${item.name}</strong>
    `;
}

function nextTestimonial(step) {
    testimonialIndex = (testimonialIndex + step + testimonials.length) % testimonials.length;
    renderTestimonial(testimonialIndex);
}

if (testimonialPrev) testimonialPrev.addEventListener("click", () => nextTestimonial(-1));
if (testimonialNext) testimonialNext.addEventListener("click", () => nextTestimonial(1));
window.setInterval(() => nextTestimonial(1), 5000);

if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(quoteForm);
        const name = formData.get("name")?.toString().trim();
        const phone = formData.get("phone")?.toString().trim();
        const pickup = formData.get("pickup")?.toString().trim();
        const drop = formData.get("drop")?.toString().trim();
        const goods = formData.get("goods")?.toString().trim();
        const message = formData.get("message")?.toString().trim();

        if (!name || !phone || !pickup || !drop || !goods) {
            formNote.textContent = "Please fill the required fields before sending your quote request.";
            formNote.style.color = "#c0392b";
            return;
        }

        const summary = [
            "Hello, I need a transport quote.",
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Pickup: ${pickup}`,
            `Drop: ${drop}`,
            `Goods Type: ${goods}`,
            `Message: ${message || "Not provided"}`
        ].join("\n");

        const whatsappUrl = `https://wa.me/919000000000?text=${encodeURIComponent(summary)}`;
        formNote.textContent = "Opening WhatsApp with your quote request.";
        formNote.style.color = "#1b7f47";
        window.open(whatsappUrl, "_blank", "noopener");
    });
}
