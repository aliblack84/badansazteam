<script setup>
import { ref, onMounted } from 'vue'

// عکس‌ها
import img0014 from '@/assets/images/0014.jpg'
import img015 from '@/assets/images/015.jpg'
import img016 from '@/assets/images/016.jpg'
import img017 from '@/assets/images/017.jpg'
import img012 from '@/assets/images/012.jpg'
import img013 from '@/assets/images/013.jpg'
import crossfit from '@/assets/images/class/crossfit-class.jpg'
import cardio from '@/assets/images/class/cardio-class.jpg'
import enamad from '@/assets/images/نماد-اعتماد.png'
import shamad from '@/assets/images/کد شامد.png'

const showMembershipModal = ref(false)
const showCoachFormModal = ref(false)

onMounted(() => {
  import('aos').then((AOS) => {
    AOS.default.init({
      duration: 1000,
      easing: 'ease-out-quart',
      once: true,
      offset: 100
    })
  })
})

// داده‌های خدمات
const services = [
  { title: 'برنامه تمرین', desc: 'مربی بدنسازی درجه ۲', img: crossfit },
  { title: 'برنامه غذایی', desc: 'متخصص تغذیه ورزشی', img: img013 },
  { title: 'مشاوره مکمل', desc: 'متخصص تغذیه', img: img012 },
  { title: 'مربی خصوصی آنلاین', desc: 'مربی بدنسازی حرفه‌ای', img: cardio }
]
</script>

<template>
  <div dir="rtl" lang="fa">

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg fixed-top navbar-dark shadow-lg" style="background: rgba(0,0,0,0.85); backdrop-filter: blur(12px);">
      <div class="container">
        <a class="navbar-brand fw-bold fs-4" href="#">
          <span class="text-warning">Badansaz</span>Team
        </a>
        <button class="navbar-toggler border-warning" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto gap-4">
            <li class="nav-item"><a href="#home" class="nav-link text-white hover-warning">خانه</a></li>
            <li class="nav-item"><a href="#about" class="nav-link text-white hover-warning">درباره ما</a></li>
            <li class="nav-item"><a href="./rules.html" class="nav-link text-white hover-warning">قوانین</a></li>
            <li class="nav-item"><a href="#class" class="nav-link text-white hover-warning">خدمات</a></li>
            <li class="nav-item"><a href="#contact" class="nav-link text-white hover-warning">تماس با ما</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section id="home" class="hero position-relative d-flex align-items-center justify-content-center text-white text-center overflow-hidden">
      <div class="hero-bg"></div>
      <div class="container position-relative z-3">
        <h1 class="display-3 fw-bold mb-4" data-aos="fade-up">بدنسازی برای همه!</h1>
        <p class="lead fs-3 mb-5" data-aos="fade-up" data-aos-delay="200">جامعه بهترین مربی‌های ایران در دستان شماست</p>
        <div data-aos="fade-up" data-aos-delay="400">
          <a href="#about" class="btn custom-btn btn-lg px-5 py-3 mx-2">شروع کن</a>
          <a href="#about" class="btn custom-btn-bordered btn-lg px-5 py-3 mx-2">بیشتر بدانید</a>
        </div>
      </div>
    </section>

    <!-- FEATURE -->
    <section class="py-6" style="background: linear-gradient(135deg, #111 0%, #222 100%);">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6" data-aos="fade-right">
            <h2 class="text-warning display-5 fw-bold mb-4">مبتدی هستی؟</h2>
            <h4 class="text-white mb-4">می‌خوای بدنت رو تغییر بدی؟</h4>
            <p class="text-white-50 fs-5">ما بهترین مربی‌های ایران رو برات آوردیم — فقط یه کلیک فاصله‌ای!</p>
            <div class="mt-5">
              <a href="https://myket.ir/app/com.bodybuilder_app.app" target="_blank" class="btn custom-btn px-5 py-3 me-3">دانلود اندروید</a>
              <a href="http://body.badansazteam.ir/bodybuilder/ClientPwa/web/" target="_blank" class="btn custom-btn-bordered px-5 py-3">نسخه وب/iOS</a>
            </div>
          </div>
          <div class="col-lg-6" data-aos="fade-left">
            <div class="glass-card p-5 rounded-4 shadow-lg">
              <h3 class="text-center text-warning mb-4">چرا BadansazTeam؟</h3>
              <ul class="list-unstyled text-white fs-5">
                <li class="mb-3">برنامه حرفه‌ای تمرین</li>
                <li class="mb-3">برنامه تغذیه و مکمل</li>
                <li class="mb-3">انیمیشن حرکات تخصصی</li>
                <li class="mb-3">مربی آنلاین 24 ساعته</li>
                <li class="mb-3 text-warning fw-bold">کمترین هزینه در ایران</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT + برنامه‌های آماده -->
    <section id="about" class="py-6 bg-dark">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-5" data-aos="fade-up">
            <h2 class="text-warning display-5 fw-bold mb-4">تیم مربیان آنلاین بدن‌ساز</h2>
            <p class="text-white-50 fs-5 leading-8">
              شرکت <strong class="text-warning">فاتحان نو حرکت و سلامت</strong> (شماره ثبت ۷۱۵۰) مستقر در پارک علم و فناوری خراسان شمالی،
              با شعار <span class="text-warning">«بدنسازی برای همه»</span> بهترین خدمات ورزشی رو با کمترین هزینه به همه ایرانی‌ها می‌رسونه.
            </p>
            <div class="mt-4">
              <a href="https://myket.ir/app/com.bodybuilder_app.app" class="text-warning fw-bold">دانلود رایگان اندروید</a>
              <span class="text-white-50 mx-2">|</span>
              <a href="http://body.badansazteam.ir/bodybuilder/ClientPwa/web/" class="text-warning fw-bold">نسخه وب/iOS</a>
            </div>
          </div>

          <div class="col-lg-7">
            <div class="row g-4">
              <div class="col-6" v-for="n in 4" :key="n" data-aos="zoom-in" :data-aos-delay="n*100">
                <div class="program-card overflow-hidden rounded-4 shadow-lg h-100">
                  <img :src="n===1 ? img0014 : n===2 ? img015 : n===3 ? img017 : img016" class="w-100" style="height:240px; object-fit:cover;">
                  <div class="p-4 bg-black bg-opacity-90">
                    <h5 class="text-warning">{{ n<=2 ? 'برنامه کاهش وزن' : 'برنامه افزایش وزن' }}</h5>
                    <p class="text-white-50 small">{{ n%2===1 ? '۳ روز در هفته' : '۴ روز در هفته' }}</p>
                    <button @click="showMembershipModal = true" class="btn custom-btn w-100 mt-3">دریافت — ۹۹,۰۰۰ تومان</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="class" class="py-6" style="background: #0d0d0d;">
      <div class="container">
        <div class="text-center mb-6" data-aos="fade-up">
          <h6 class="text-warning text-uppercase tracking-wider">برنامه تخصصی</h6>
          <h2 class="text-white display-5 fw-bold">از بهترین مربیان برنامه بگیر</h2>
        </div>
        <br>
        <div class="row g-3" >
          <div class="col-lg-3 col-md-6" v-for="(service, i) in services" :key="i" data-aos="fade-up" :data-aos-delay="i*100">
            <div class="service-card text-center p-3 rounded-4 shadow-lg h-100">
              <img :src="service.img" class="rounded-3 mb-4 w-100" style="height:200px; object-fit:cover;">
              <h5 class="text-warning">{{ service.title }}</h5>
              <p class="text-white-50 small">{{ service.desc }}</p>
              <button @click="showCoachFormModal = true" class="btn custom-btn w-100 mt-3">دریافت — ۴۹۹,۰۰۰ تومان</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="py-6" style="background: linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%);">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-5 mb-lg-0">
            <h2 class="text-white mb-4 text-center text-lg-end" data-aos="fade-up">برای ارتباط با ما پیام بگذار</h2>
            <form @submit.prevent class="contact-form-modern p-5 rounded-4 shadow-lg" data-aos="fade-up" data-aos-delay="200">
              <div class="form-group position-relative mb-4">
                <input type="text" class="form-control-modern" placeholder=" " required>
                <label>نام و نام خانوادگی</label>
              </div>
              <div class="form-group position-relative mb-4">
                <input type="tel" class="form-control-modern" placeholder=" " required>
                <label>شماره تماس</label>
              </div>
              <div class="form-group position-relative mb-4">
                <input type="email" class="form-control-modern" placeholder=" ">
                <label>آدرس ایمیل (اختیاری)</label>
              </div>
              <div class="form-group position-relative mb-4">
                <textarea class="form-control-modern textarea" rows="5" placeholder=" " required></textarea>
                <label>متن پیام شما</label>
              </div>
              <button type="submit" class="btn custom-btn w-100 py-3 fw-bold fs-5 shadow">ارسال پیام</button>
            </form>
          </div>
          <div class="col-lg-6 text-center text-white">
            <h2 class="mb-4" data-aos="fade-up">آدرس ما</h2>
            <p class="lead mb-4" data-aos="fade-up" data-aos-delay="100">
              خراسان شمالی، بجنورد، پارک علم و فناوری، بلوک اف - واحد ۲۶
            </p>
            <div class="map-wrapper rounded-4 overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="200">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3159.684007431249!2d57.2644748!3d37.4153707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f70be3736c7b8cf%3A0xd09635257bca5e5b!2sNorth%20Khorasan%20Science%20and%20Technology%20Park!5e0!3m2!1sen!2s!4v1649500000000!5m2!1sen!2s" width="100%" height="380" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="py-5 text-white" style="background: linear-gradient(135deg, #0f0f0f 0%, #1a0000 100%); border-top: 5px solid #ff6b00;">
      <div class="container">
        <div class="row text-center text-lg-start">
          <div class="col-lg-4 mb-4">
            <h4 class="fw-bold mb-3"><span class="text-warning">Badansaz</span>Team</h4>
            <p class="text-white-50 mb-1">© ۱۴۰۴ - ۲۰۲۵ تمام حقوق محفوظ است</p>
            <p class="text-white-50 small">طراحی و توسعه با <span class="text-warning">♥</span> در ایران</p>
          </div>
          <div class="col-lg-4 mb-4">
            <div class="text-center text-lg-start">
              <p class="mb-2"><strong class="text-warning">ایمیل:</strong><br><a href="mailto:badansazteam@gmail.com" class="text-white hover-orange">badansazteam@gmail.com</a></p>
              <p class="mb-0"><strong class="text-warning">تلفن:</strong><br><a href="tel:09916822321" class="text-white hover-orange">۰۹۹۱۶۸۲۲۳۲۱</a></p>
            </div>
          </div>
          <div class="col-lg-4 text-center">
            <div class="d-flex justify-content-center gap-4 flex-wrap">
              <a href="https://trustseal.enamad.ir/?id=625665&Code=fu3b75bqigF9ln0AoKmKSRNrtZue3WG7" target="_blank">
                <img :src="enamad" alt="اینماد" width="100" class="img-fluid shadow-lg rounded hover-lift">
              </a>
              <a href="https://shamad.samandehi.ir/_layouts/ShamadDetail.aspx?shamadcode=1-2-878684-63-0-1" target="_blank">
                <img :src="shamad" alt="شامد" width="100" class="img-fluid shadow-lg rounded hover-lift">
              </a>
            </div>
          </div>
        </div>
        <hr class="border-orange opacity-30 my-5">
        <p class="text-center small text-white-50 mb-0">
          شرکت فاتحان نو حرکت و سلامت • شماره ثبت: ۷۱۵۰ • پارک علم و فناوری خراسان شمالی
        </p>
      </div>
    </footer>

    <!-- مدال‌ها -->
    <teleport to="body">
      <!-- مدال ۹۹ هزار -->
      <div v-if="showMembershipModal" class="modal-backdrop show" @click.self="showMembershipModal = false"></div>
      <div v-if="showMembershipModal" class="modal show d-block" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content bg-dark text-white">
            <div class="modal-header border-0">
              <h2 class="modal-title">خرید برنامه آماده</h2>
              <button @click="showMembershipModal = false" class="btn-close btn-close-white"></button>
            </div>
            <div class="modal-body text-end">
              <form @submit.prevent class="p-3">
                <input type="text" class="form-control mb-3" placeholder="نام و نام خانوادگی" required>
                <input type="email" class="form-control mb-3" placeholder="ایمیل" required>
                <input type="tel" class="form-control mb-3" placeholder="شماره تماس" required>
                <p class="text-warning my-3">مبلغ قابل پرداخت: ۹۹,۰۰۰ تومان</p>
                <button type="submit" class="btn custom-btn w-100">پرداخت و دانلود PDF</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- مدال ۴۹۹ هزار -->
      <div v-if="showCoachFormModal" class="modal-backdrop show" @click.self="showCoachFormModal = false"></div>
      <div v-if="showCoachFormModal" class="modal show d-block" tabindex="-1">
        <div class="modal-dialog modal-lg modal-dialog-scrollable">
          <div class="modal-content bg-dark text-white">
            <div class="modal-header border-0">
              <h2 class="modal-title">درخواست مربی اختصاصی</h2>
              <button @click="showCoachFormModal = false" class="btn-close btn-close-white"></button>
            </div>
            <div class="modal-body text-end">
              <form @submit.prevent class="p-3">
                <input type="text" class="form-control mb-3" placeholder="نام و نام خانوادگی" required>
                <input type="number" class="form-control mb-3" placeholder="قد (سانتی‌متر)" required>
                <input type="number" class="form-control mb-3" placeholder="وزن (کیلوگرم)" required>
                <textarea class="form-control mb-3" rows="4" placeholder="هدف شما از ورزش چیست؟" required></textarea>
                <input type="email" class="form-control mb-3" placeholder="ایمیل" required>
                <input type="tel" class="form-control mb-3" placeholder="شماره تماس" required>
                <p class="text-warning my-3">مبلغ قابل پرداخت: ۴۹۹,۰۰۰ تومان</p>
                <button type="submit" class="btn custom-btn w-100">ثبت و پرداخت</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<style scoped>
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

* { font-family: 'Vazirmatn', sans-serif !important; }

.hero { min-height: 100vh; }
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1517836359372-0081bd3bea4e?q=80&w=2070') center/cover;
  transform: scale(1.05);
}

/* کارت‌ها */
.glass-card, .program-card, .service-card, .contact-form-modern {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255,107,0,0.3);
  transition: all 0.4s;
}
.program-card:hover, .service-card:hover { transform: translateY(-15px) scale(1.03); box-shadow: 0 25px 50px rgba(255,107,0,0.3)!important; }

/* دکمه‌ها */
.custom-btn {
  background: linear-gradient(45deg, #ff6b00, #ff8c33);
  border: none;
  border-radius: 50px;
  padding: 14px 36px;
  font-weight: bold;
  box-shadow: 0 8px 20px rgba(255,107,0,0.4);
  transition: all 0.4s;
}
.custom-btn:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(255,107,0,0.6); }
.custom-btn-bordered { background: transparent; border: 2px solid #ff6b00; color: #ff6b00; }
.custom-btn-bordered:hover { background: #ff6b00; color: white; }

/* فرم تماس */
.form-control-modern { background: transparent; border: none; border-bottom: 2px solid #ff6b00; color: white; padding: 20px 10px 10px; }
.form-control-modern:focus { outline: none; border-color: #ff8c33; box-shadow: 0 0 15px rgba(255,107,0,0.3); }
.form-control-modern + label { position: absolute; top: 20px; right: 10px; color: #aaa; transition: all 0.3s; }
.form-control-modern:focus + label, .form-control-modern:not(:placeholder-shown) + label {
  top: -5px; font-size: 0.9rem; color: #ff6b00; background: #111; padding: 0 8px; border-radius: 4px;
}
.textarea + label { top: 20px !important; }

/* افکت‌ها */
.hover-warning:hover { color: #ff8c33 !important; transition: 0.3s; }
.hover-lift:hover { transform: translateY(-10px); transition: 0.4s; }
.border-orange { border-color: #ff6b00 !important; }
.map-wrapper { border: 4px solid #ff6b00; }

/* فاصله‌ها */
.py-6 { padding: 120px 0; }
.leading-8 { line-height: 2.2; }
.tracking-wider { letter-spacing: 4px; }

.modal-backdrop { background: rgba(0,0,0,0.9); position: fixed; inset: 0; z-index: 1040; }
.modal { z-index: 1050; }
</style>