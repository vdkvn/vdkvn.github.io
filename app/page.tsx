import {
  Accessibility,
  ArrowRight,
  Calendar,
  Compass,
  Download,
  ExternalLink,
  HelpCircle,
  Mail,
  Radio,
  Sparkles,
  Store,
  Wifi,
} from "lucide-react";
import { AppLink as Link } from "@/components/AppLink";
import { SiteFooter, SiteHeader } from "@/components/SiteNavigation";
import { allAddonsList } from "@/lib/addons-data";
import { projectsDetailList } from "@/lib/projects-data";
import updatesData from "@/lib/updates.json";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Home() {
  const recentAddons = allAddonsList.slice(0, 6);
  const myProjects = projectsDetailList.filter(
    (p) => p.slug === "nvda-network-optimizer" || p.slug === "radiotv"
  );
  return (
    <>
      <SiteHeader />
      <main id="noi-dung-chinh" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-copy">
            <p className="eyebrow">Dự án của Khánh · Tiện ích cộng đồng NVDA</p>
            <h1 id="hero-title">Công nghệ dễ tiếp cận,<br />bắt đầu từ việc hằng ngày.</h1>
            <p className="hero-lead">Tìm và tải tiện ích cho NVDA, cập nhật bản NVDA mới nhất và xem hướng dẫn bằng tiếng Việt. Tra cứu nhanh {allAddonsList.length}+ add-on với đầy đủ thông tin phím tắt và ghi chú cài đặt.</p>
            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "1rem" }}>
              <a 
                className="button button-primary" 
                href="https://github.com/nvaccess/nvda/releases/download/release-2026.3.2/nvda_2026.3.2.exe"
                title="Tải bộ cài đặt chính thức NVDA 2026.3.2 cho Windows"
              >
                <Download size={18} aria-hidden="true" /> Tải NVDA 2026.3.2 mới nhất (67 MB)
              </a>
              <Link className="button button-secondary" href="/kho-addon">
                Khám phá Kho {allAddonsList.length}+ Add-on <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            {/* Banner nổi bật phiên bản NVDA mới nhất */}
            <div className="nvda-hero-banner" role="region" aria-label="Thông tin phát hành NVDA mới nhất">
              <div className="nvda-hero-info">
                <span className="nvda-hero-tag">
                  <Accessibility size={15} aria-hidden="true" /> Bản chính thức từ NV Access
                </span>
                <h2 className="nvda-hero-title">NVDA 2026.3.2 dành cho Windows</h2>
                <p className="nvda-hero-desc">
                  Bản phát hành ổn định nhất hiện nay. Nâng cấp khả năng duyệt web nhanh, hỗ trợ chuẩn hiển thị mới và tối ưu cho máy tính Windows 10/11 64-bit.
                </p>
              </div>
              <div className="nvda-hero-actions">
                <a 
                  href="https://github.com/nvaccess/nvda/releases/download/release-2026.3.2/nvda_2026.3.2.exe" 
                  className="btn-nvda-download"
                >
                  <Download size={18} aria-hidden="true" /> Tải bộ cài đặt ngay
                </a>
                <Link href="/du-an/nvda-screen-reader" className="btn-nvda-info">
                  Xem hướng dẫn & phím tắt <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            KHU VỰC 1: CẬP NHẬT MỚI NHẤT (Ghim ngoài trang chủ theo phong cách ddt.one)
            ================================================================= */}
        <section className="section" id="moi-cap-nhat" tabIndex={-1} aria-labelledby="recent-title">
          <span id="chuyen-muc" className="anchor-alias" aria-hidden="true" />
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Nội dung gần đây</p>
              <h2 id="recent-title">Tiện ích vừa cập nhật trên NVDA Store</h2>
              <p>
                Dữ liệu được đồng bộ từ máy chủ NVDA Store quốc tế và các kho mã nguồn mở. Bạn có thể tải ngay tệp cài đặt hoặc tra cứu thêm thông tin.
              </p>
            </div>

            <div className="recent-releases-grid">
              {recentAddons.map((addon) => (
                <article className="recent-addon-card" key={addon.id}>
                  <div className="recent-addon-header">
                    <div className="recent-addon-badges">
                      {addon.inStore ? (
                        <span className="badge-store">NVDA Store</span>
                      ) : (
                        <span className="badge-custom">Bản độc lập</span>
                      )}
                      {addon.version && <span className="badge-version">v{addon.version}</span>}
                    </div>
                    {addon.updatedAtVN && (
                      <span className="recent-addon-date">
                        <Calendar size={13} aria-hidden="true" /> {addon.updatedAtVN}
                      </span>
                    )}
                  </div>

                  <h3 className="recent-addon-title">
                    <Link href={`/kho-addon?q=${encodeURIComponent(addon.name)}`}>
                      {addon.name}
                    </Link>
                  </h3>

                  <p className="recent-addon-desc">{addon.description}</p>
                  <p className="recent-addon-author">Tác giả: <strong>{addon.author}</strong></p>

                  <div className="recent-addon-actions">
                    <a
                      href={addon.downloadUrl}
                      className="download-link"
                      title={`Tải tệp cài đặt ${addon.name}`}
                    >
                      <Download size={16} aria-hidden="true" /> Tải tệp .nvda-addon
                    </a>
                    <Link
                      href={`/kho-addon?q=${encodeURIComponent(addon.name)}`}
                      className="text-link"
                      style={{ fontSize: "0.875rem" }}
                    >
                      Chi tiết <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ marginTop: "1.75rem", textAlign: "center" }}>
              <Link href="/kho-addon" className="button button-secondary">
                <Store size={18} aria-hidden="true" /> Xem toàn bộ {allAddonsList.length}+ tiện ích tại Kho Add-on <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="section updates-section" id="nhat-ky" tabIndex={-1} aria-labelledby="updates-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="updates-title">Cập nhật từ các dự án</h2>
              <p>Thay đổi trên GitHub, có thể chưa nằm trong bản cài đặt.</p>
            </div>
            {updatesData.items.length > 0 ? <ul className="update-list">
              {updatesData.items.map((item) => <li className="update-item" key={item.slug}>
                <div>
                  <h3><a href={item.url}>Thay đổi của {item.projectName}</a></h3>
                  <p lang={Array.from(item.summary).every((character) => character.charCodeAt(0) < 128) ? "en" : undefined}>{item.summary}</p>
                </div>
                <time dateTime={item.timestamp}>{item.date}</time>
              </li>)}
            </ul> : <p>Chưa có dữ liệu cập nhật. Bạn có thể mở trang dự án để xem thông tin từ tác giả.</p>}
            <p className="section-note">Lần kiểm tra gần nhất: <time dateTime={updatesData.lastChecked}>{updatesData.lastCheckedVN}</time>. Nội dung thay đổi giữ theo thông báo của từng dự án.</p>
          </div>
        </section>

        <section className="section home-faq-section" id="hoi-dap" tabIndex={-1} aria-labelledby="home-faq-title">
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Hỏi đáp & Hỗ trợ cộng đồng</p>
              <h2 id="home-faq-title">Câu hỏi thường gặp khi dùng NVDA</h2>
              <p>Đúc kết từ kinh nghiệm thực tế của cộng đồng NVDA Việt Nam và quốc tế, giải thích ngắn gọn, dễ hiểu.</p>
            </div>
            <div className="faq-card-grid">
              <article className="faq-card">
                <h3>1. NVDA bị mất tiếng hoặc đơ đột ngột, xử lý thế nào?</h3>
                <p>
                  Nhấn tổ hợp phím <strong>Ctrl + Alt + N</strong> để khởi động lại NVDA ngay lập tức. Nếu vẫn chưa có tiếng, kiểm tra âm lượng hoặc nhấn <strong>Windows + Ctrl + Enter</strong> để mở tạm Windows Narrator kiểm tra âm thanh.
                </p>
              </article>
              <article className="faq-card">
                <h3>2. Làm sao để NVDA có giọng đọc tiếng Việt mượt mà?</h3>
                <p>
                  Mặc định NVDA dùng eSpeak NG giọng máy tính. Bạn nên cài thêm tiện ích <strong>Google TTS for NVDA</strong> (có sẵn trong Kho Add-on của Khánh) hoặc chọn bộ đọc <strong>Windows OneCore Vietnamese / Sao Mai Voice</strong> trong menu Cài đặt Tiếng nói (NVDA + Ctrl + V).
                </p>
              </article>
              <article className="faq-card">
                <h3>3. Cài đặt và gỡ bỏ tiện ích (.nvda-addon) như thế nào?</h3>
                <p>
                  Để cài: Tải tệp <code>.nvda-addon</code> về máy, nhấn <strong>Enter</strong> khi NVDA đang chạy &rarr; chọn <strong>Yes</strong> &rarr; khởi động lại NVDA. Để gỡ: Mở menu NVDA (NVDA + N) &rarr; Công cụ &rarr; Quản lý tiện ích &rarr; chọn tiện ích và nhấn <strong>Gỡ bỏ</strong>.
                </p>
              </article>
              <article className="faq-card">
                <h3>4. Phím NVDA là phím nào trên máy tính bàn và laptop?</h3>
                <p>
                  Mặc định phím NVDA là phím <strong>Insert</strong>. Trên máy tính xách tay (Laptop) không có phím Insert rời, bạn có thể gán phím <strong>Caps Lock</strong> làm phím NVDA trong menu Tùy chọn &rarr; Bàn phím &rarr; tích chọn <em>Dùng CapsLock làm phím bổ trợ</em>.
                </p>
              </article>
              <article className="faq-card">
                <h3>5. Cập nhật NVDA lên bản mới có làm lỗi các add-on cũ không?</h3>
                <p>
                  Các bản cập nhật thường kỳ hoạt động rất ổn định. Đối với các bản cập nhật lớn của năm, một số tiện ích cũ có thể tạm dừng. Bạn có thể vào <strong>Kho Add-on của Khánh</strong> để tải các bản đã được tác giả quốc tế cập nhật tương thích mới nhất.
                </p>
              </article>
              <article className="faq-card">
                <h3>6. Làm sao để đọc lướt trang web nhanh nhất bằng NVDA?</h3>
                <p>
                  Khi lướt web, dùng phím <strong>H</strong> để nhảy nhanh qua các Tiêu đề (Heading), phím <strong>K</strong> qua các Liên kết (Link), phím <strong>F</strong> qua các Ô nhập liệu và phím <strong>T</strong> qua Bảng. Nhấn thêm <strong>Shift</strong> để quay lui về mục trước.
                </p>
              </article>
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/du-an/nvda-screen-reader" className="text-link">
                Xem hướng dẫn chi tiết & bảng phím tắt đầy đủ của NVDA <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            KHU VỰC 4: DỰ ÁN CỦA VÕ DUY KHÁNH & GIỚI THIỆU TÁC GIẢ (Cuối trang)
            ================================================================= */}
        <section className="section author-section" id="tac-gia" tabIndex={-1} aria-labelledby="author-title">
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Tác giả & Đóng góp</p>
              <h2 id="author-title">Dự án của Võ Duy Khánh</h2>
              <p>
                Tiện ích và phần mềm do Khánh trực tiếp xây dựng nhằm phục vụ nhu cầu làm việc và giải trí hàng ngày của người khiếm thị.
              </p>
            </div>

            <div className="author-profile-card">
              <h3>Về Võ Duy Khánh</h3>
              <p>
                Là một người dùng khiếm thị gắn bó nhiều năm với trình đọc màn hình NVDA, tôi phát triển các tiện ích bổ trợ với tiêu chí: thao tác bằng bàn phím phải thật nhanh, âm thanh rõ ràng và không phụ thuộc vào chuột. Các dự án đều được mở mã nguồn minh bạch để cộng đồng cùng sử dụng và đóng góp.
              </p>
            </div>

            <div className="author-projects-grid">
              {myProjects.map((project) => {
                const isNetwork = project.slug === "nvda-network-optimizer";
                const Icon = isNetwork ? Wifi : Radio;
                return (
                  <article className="project-card" key={project.slug}>
                    <div className="project-card-top">
                      <span className="project-icon" aria-hidden="true">
                        <Icon size={24} />
                      </span>
                      <p className="project-category">{project.category}</p>
                    </div>
                    <h3>
                      <Link href={`/du-an/${project.slug}`}>{project.name}</Link>
                    </h3>
                    <p className="project-description">{project.subtitle}</p>
                    <p className="project-status">{project.status}</p>
                    <div className="project-card-actions">
                      {project.downloadUrl && (
                        <a href={project.downloadUrl} className="download-link">
                          <Download size={17} aria-hidden="true" /> {project.downloadLabel}
                        </a>
                      )}
                      <Link href={`/du-an/${project.slug}`} className="text-link">
                        Hướng dẫn sử dụng & Phím tắt <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mạng lưới cộng đồng NVDA quốc tế & Việt Nam */}
            <div style={{ marginTop: "2.5rem" }} role="region" aria-label="Mạng lưới cộng đồng NVDA">
              <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>
                Cổng thông tin các cộng đồng NVDA
              </h3>
              <p style={{ color: "var(--muted-ink)", fontSize: "0.9375rem", marginBottom: "1rem" }}>
                Các trang web chính thức của cộng đồng quốc tế và Việt Nam. Bạn có thể truy cập trực tiếp để tra cứu thêm tài liệu gốc hoặc thảo luận cùng bạn bè khiếm thị khắp thế giới.
              </p>
              <div className="community-sources-grid">
                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🌐</span>
                  <h4 className="community-source-title">
                    <a href="https://addons.nvaccess.org/" target="_blank" rel="noreferrer">
                      NV Access Store <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Cửa hàng Add-on chính thức toàn cầu do tổ chức NV Access (Úc) vận hành.</p>
                  <p className="community-source-meta">addons.nvaccess.org</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">💬</span>
                  <h4 className="community-source-title">
                    <a href="https://nvda.groups.io/g/nvda" target="_blank" rel="noreferrer">
                      Diễn đàn NVDA Toàn cầu <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Cộng đồng thảo luận, giải đáp thắc mắc và hỗ trợ kỹ thuật NVDA lớn nhất thế giới trên Groups.io.</p>
                  <p className="community-source-meta">nvda.groups.io</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🇪🇸</span>
                  <h4 className="community-source-title">
                    <a href="https://nvda.es/" target="_blank" rel="noreferrer">
                      Cộng đồng Tây Ban Nha <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Hiệp hội NVDA en Español – nơi khởi xướng và phát triển hàng chục tiện ích nổi tiếng toàn cầu.</p>
                  <p className="community-source-meta">nvda.es</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🇫🇷</span>
                  <h4 className="community-source-title">
                    <a href="https://www.nvda.fr/" target="_blank" rel="noreferrer">
                      Cộng đồng Pháp (NVDA-FR) <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Hiệp hội người dùng khiếm thị Pháp ngữ với kho tài liệu hướng dẫn chuyên sâu và add-on trợ năng.</p>
                  <p className="community-source-meta">nvda.fr</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🇷🇺</span>
                  <h4 className="community-source-title">
                    <a href="https://nvda.ru/" target="_blank" rel="noreferrer">
                      Cộng đồng Nga (NVDA.ru) <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Cộng đồng Đông Âu chuyên sâu về các add-on tin nhắn (Telegram, WhatsApp) và công cụ can thiệp hệ thống.</p>
                  <p className="community-source-meta">nvda.ru</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🇯🇵</span>
                  <h4 className="community-source-title">
                    <a href="https://nvda.jp/" target="_blank" rel="noreferrer">
                      Cộng đồng Nhật Bản <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Nhóm phát triển NVDA Japanese Team chuyên tối ưu bộ gõ ký tự Hán tự, phím tắt và giọng đọc khu vực châu Á.</p>
                  <p className="community-source-meta">nvda.jp</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">📦</span>
                  <h4 className="community-source-title">
                    <a href="https://nvdaaddons.github.io/" target="_blank" rel="noreferrer">
                      NVDA Addons GitHub <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Kho mã nguồn mở kế thừa của cộng đồng quốc tế, lưu trữ tài liệu chuẩn hóa và hướng dẫn lập trình tiện ích.</p>
                  <p className="community-source-meta">nvdaaddons.github.io</p>
                </div>

                <div className="community-source-card">
                  <span className="community-source-flag" aria-hidden="true">🇻🇳</span>
                  <h4 className="community-source-title">
                    <a href="https://saomaicenter.org/vi/phan-mem/nvda" target="_blank" rel="noreferrer">
                      Cộng đồng Sao Mai (VN) <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </h4>
                  <p className="community-source-desc">Trung tâm Vì người mù Sao Mai – đơn vị tiên phong dịch thuật, phổ biến và phát triển giọng đọc Việt cho NVDA.</p>
                  <p className="community-source-meta">saomaicenter.org</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="cong-dong" tabIndex={-1} aria-labelledby="feedback-title">
          <div className="shell feedback-grid">
            <div>
              <p className="eyebrow">Cùng cải thiện</p>
              <h2 id="feedback-title">Có điều gì chưa thuận tiện?</h2>
              <p>Hãy cho tác giả biết bạn gặp khó khăn ở bước nào, phiên bản đang dùng và kết quả mong muốn.</p>
              <div className="email-feedback-card">
                <h3>Góp ý nhanh qua Email & Facebook</h3>
                <p>Không cần tài khoản GitHub. Bạn có thể nhắn tin hoặc gửi email trực tiếp cho Khánh:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
                  <a
                    href="mailto:voduykhanh.mata@gmail.com?subject=[VDK-Website]%20Góp%20ý%20cùng%20Võ%20Duy%20Khánh&body=Chào%20Khánh,%0D%0A%0D%0ATôi%20muốn%20góp%20ý/báo%20lỗi%20về:%0D%0A-%20Dự%20án:%20%0D%0A-%20Nội%20dung:%20%0D%0A-%20Phiên%20bản%20NVDA%20đang%20dùng:%20"
                    className="email-button"
                  >
                    <Mail size={18} aria-hidden="true" /> Gửi email cho Khánh
                  </a>
                  <a
                    href="https://www.facebook.com/vo.voduykhanh.12/"
                    target="_blank"
                    rel="noreferrer"
                    className="facebook-button"
                  >
                    <FacebookIcon size={18} /> Facebook Võ Duy Khánh
                    <span className="sr-only"> (mở trong thẻ mới)</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="feedback-links">
              <p className="section-note" style={{ marginTop: 0, fontWeight: 700 }}>Hoặc theo dõi và báo lỗi công khai trên GitHub:</p>
              <a href="https://www.facebook.com/vo.voduykhanh.12/" target="_blank" rel="noreferrer">
                Nhắn tin qua Facebook Võ Duy Khánh <ArrowRight size={18} aria-hidden="true" />
                <span className="sr-only"> (mở trong thẻ mới)</span>
              </a>
              <a href="https://github.com/vdkvn/vdkvn.github.io/issues">Góp ý về website trên GitHub <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="https://github.com/voduykhanhmata-ctrl/radiotv/issues">Báo lỗi hoặc đề xuất kênh RadioTV <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="https://github.com/voduykhanhmata-ctrl/nvda-network-optimizer/issues">Góp ý NVDA Network Optimizer <ArrowRight size={18} aria-hidden="true" /></a>
              <p className="section-note">Gửi góp ý qua GitHub cần có tài khoản.</p>
            </div>
          </div>
        </section>

        <section className="section access-section" id="tiep-can" tabIndex={-1} aria-labelledby="access-title">
          <div className="shell access-grid">
            <div>
              <h2 id="access-title">Dùng website bằng bàn phím</h2>
              <p>Nhấn Tab để đi tới liên kết, Shift+Tab để quay lại và Enter để mở. Liên kết đầu trang giúp bỏ qua menu.</p>
            </div>
            <div>
              <p>Với NVDA ở chế độ duyệt, nhấn H để đi qua tiêu đề hoặc NVDA+F7 để mở danh sách liên kết.</p>
              <p>Website không tự phát âm thanh. Nếu gặp nội dung khó đọc hoặc khó thao tác, bạn có thể <a href="https://github.com/vdkvn/vdkvn.github.io/issues">gửi góp ý về khả năng tiếp cận</a>.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
