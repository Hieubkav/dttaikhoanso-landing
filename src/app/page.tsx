export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-accent border-b border-border sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                <span className="text-accent font-bold text-xl">DT</span>
              </div>
              <h1 className="text-2xl font-bold text-primary">Tài Khoản Số</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">Trang chủ</a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">Sản phẩm</a>
              <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">Đánh giá</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">Liên hệ</a>
              <a href="/dashboard" className="text-foreground/50 hover:text-primary transition-colors text-sm">Admin</a>
            </nav>
            <button className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-secondary via-background to-secondary py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              🔥 Ưu đại đặc biệt - Giảm giá lên đến 50%
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Tài Khoản Premium
              <span className="text-primary block">AI & Design Tools</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-4xl mx-auto leading-relaxed">
              Mở khóa sức mạnh của <strong>ChatGPT Plus</strong>, <strong>Grok Premium</strong>,
              <strong>Canva Pro</strong>, <strong>CapCut Pro</strong> và <strong>Veo3</strong> với giá tốt nhất thị trường.
              Uy tín, chất lượng, giao hàng tức thì!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="#products" className="bg-primary text-accent px-8 py-4 rounded-lg font-semibold hover:bg-primary-light transition-all transform hover:scale-105 shadow-lg">
                🚀 Xem Sản Phẩm Ngay
              </a>
              <a href="#contact" className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-accent transition-all">
                💬 Tư Vấn Miễn Phí
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-foreground/70">Khách hàng tin tưởng</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-foreground/70">Hỗ trợ khách hàng</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">99%</div>
                <div className="text-foreground/70">Tỷ lệ thành công</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5⭐</div>
                <div className="text-foreground/70">Đánh giá trung bình</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sản Phẩm <span className="text-primary">Premium</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Khám phá bộ sưu tập tài khoản premium hàng đầu cho AI, thiết kế và chỉnh sửa video
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* ChatGPT Plus */}
            <div className="bg-accent rounded-2xl border border-border p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">🤖</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">ChatGPT Plus</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Truy cập không giới hạn GPT-4, tốc độ nhanh hơn, ưu tiên trong giờ cao điểm và các tính năng mới nhất
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  GPT-4 Unlimited
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Tốc độ phản hồi nhanh
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Ưu tiên truy cập
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Plugin & Browse web
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">299.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">599.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-50%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Ngay
              </button>
            </div>

            {/* Grok Premium */}
            <div className="bg-accent rounded-2xl border border-border p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Grok Premium</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                AI của Elon Musk với khả năng truy cập real-time X (Twitter), phân tích dữ liệu và tư duy sáng tạo
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Real-time X data
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Phân tích xu hướng
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Tư duy sáng tạo
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Không giới hạn chat
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">399.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">799.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-50%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Ngay
              </button>
            </div>

            {/* Canva Pro */}
            <div className="bg-accent rounded-2xl border border-border p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">🎨</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Canva Pro</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Hàng triệu template premium, AI Magic Studio, background remover và brand kit chuyên nghiệp
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  100M+ premium content
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  AI Magic Studio
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Background Remover
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Brand Kit & Fonts
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">199.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">399.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-50%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Ngay
              </button>
            </div>

            {/* CapCut Pro */}
            <div className="bg-accent rounded-2xl border border-border p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">🎬</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">CapCut Pro</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Chỉnh sửa video chuyên nghiệp với AI, effects premium, 4K export và cloud storage không giới hạn
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  4K Video Export
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  AI Video Effects
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Premium Templates
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Cloud Storage
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">149.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">299.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-50%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Ngay
              </button>
            </div>

            {/* Veo3 */}
            <div className="bg-accent rounded-2xl border border-border p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">🎥</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Veo3 Premium</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                AI tạo video từ text mới nhất của Google, chất lượng 4K, thời lượng dài và hiệu ứng chuyên nghiệp
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Text-to-Video AI
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  4K Resolution
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Extended Duration
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Professional Effects
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">499.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">999.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-50%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Ngay
              </button>
            </div>

            {/* Combo Package */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border-2 border-primary p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-accent px-4 py-2 rounded-full text-sm font-bold">🔥 COMBO HOT</span>
              </div>
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-accent font-bold text-2xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">All-in-One Combo</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Tất cả 5 tài khoản premium: ChatGPT + Grok + Canva + CapCut + Veo3 với giá siêu ưu đãi
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  ChatGPT Plus (299k)
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Grok Premium (399k)
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Canva Pro (199k)
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  CapCut Pro (149k)
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-green-500 mr-2">✓</span>
                  Veo3 Premium (499k)
                </div>
              </div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">999.000đ</span>
                  <span className="text-foreground/50 line-through ml-2">1.545.000đ</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">-35%</span>
              </div>
              <button className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                🛒 Mua Combo Ngay
              </button>
            </div>
          </div>
        </div>
      </section>



      {/* Testimonials */}
      <section id="testimonials" className="py-20 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Khách Hàng <span className="text-primary">Nói Gì?</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Hơn 1000+ khách hàng đã tin tưởng và sử dụng dịch vụ của chúng tôi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-accent rounded-2xl p-6 border border-border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-accent font-bold">A</span>
                </div>
                <div>
                  <h4 className="font-bold">Anh Minh</h4>
                  <p className="text-sm text-foreground/70">Content Creator</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">⭐</span>
                ))}
              </div>
              <p className="text-foreground/80">
                &ldquo;ChatGPT Plus giúp mình tạo content nhanh gấp 10 lần. Giá rẻ, giao hàng nhanh, hỗ trợ tận tình!&rdquo;
              </p>
            </div>

            <div className="bg-accent rounded-2xl p-6 border border-border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-accent font-bold">L</span>
                </div>
                <div>
                  <h4 className="font-bold">Chị Linh</h4>
                  <p className="text-sm text-foreground/70">Graphic Designer</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">⭐</span>
                ))}
              </div>
              <p className="text-foreground/80">
                &ldquo;Canva Pro với hàng triệu template premium giúp công việc thiết kế của mình trở nên dễ dàng hơn rất nhiều!&rdquo;
              </p>
            </div>

            <div className="bg-accent rounded-2xl p-6 border border-border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-accent font-bold">T</span>
                </div>
                <div>
                  <h4 className="font-bold">Anh Tuấn</h4>
                  <p className="text-sm text-foreground/70">Video Editor</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">⭐</span>
                ))}
              </div>
              <p className="text-foreground/80">
                &ldquo;CapCut Pro xuất video 4K không watermark, hiệu ứng AI cực đỉnh. Đáng đồng tiền bát gạo!&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Liên Hệ <span className="text-primary">Ngay</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Đội ngũ tư vấn chuyên nghiệp sẵn sàng hỗ trợ bạn 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Thông Tin Liên Hệ</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                    <span className="text-accent text-xl">📱</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Hotline</h4>
                    <p className="text-foreground/80">0123.456.789</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                    <span className="text-accent text-xl">📧</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-foreground/80">support@dttaikhoanso.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                    <span className="text-accent text-xl">💬</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Telegram</h4>
                    <p className="text-foreground/80">@dttaikhoanso</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                    <span className="text-accent text-xl">🕒</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Giờ Làm Việc</h4>
                    <p className="text-foreground/80">24/7 - Luôn sẵn sàng hỗ trợ</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-6">Gửi Tin Nhắn</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Họ và tên"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Số điện thoại"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Tin nhắn của bạn..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-accent py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors"
                >
                  📤 Gửi Tin Nhắn
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                  <span className="text-accent font-bold text-xl">DT</span>
                </div>
                <h3 className="text-2xl font-bold">Tài Khoản Số</h3>
              </div>
              <p className="text-accent/80 mb-6 max-w-md">
                Đơn vị cung cấp tài khoản premium hàng đầu Việt Nam. Uy tín - Chất lượng - Giá tốt.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span>📱</span>
                </a>
                <a href="#" className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                  <span>💬</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Sản Phẩm</h4>
              <ul className="space-y-2 text-accent/80">
                <li><a href="#" className="hover:text-primary transition-colors">ChatGPT Plus</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Grok Premium</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Canva Pro</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">CapCut Pro</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Veo3 Premium</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Hỗ Trợ</h4>
              <ul className="space-y-2 text-accent/80">
                <li><a href="#" className="hover:text-primary transition-colors">Hướng dẫn mua hàng</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo hành</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Điều khoản sử dụng</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Liên hệ</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-accent/20 mt-12 pt-8 text-center">
            <p className="text-accent/60">
              © 2024 DT Tài Khoản Số. Tất cả quyền được bảo lưu.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
