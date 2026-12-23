import Link from "next/link";

const supportEmail = "tomchamberlain000@gmail.com";

export function SiteFooter() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="site-footer-inner">
        <div>
          <strong>FreeAIPPT</strong>
          <p>AI presentation creation and editable PowerPoint templates.</p>
        </div>
        <nav aria-label="Legal and support">
          <Link href="/terms.html" data-testid="footer-terms-link">Terms of Service / 服务条款</Link>
          <Link href="/privacy.html" data-testid="footer-privacy-link">Privacy Policy / 隐私政策</Link>
          <a href={`mailto:${supportEmail}`} data-testid="footer-contact-link">Contact / 联系：{supportEmail}</a>
        </nav>
      </div>
    </footer>
  );
}
