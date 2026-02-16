
import React from 'react';

interface PoliciesProps {
  page: 'privacy' | 'terms' | 'dmca';
}

const Policies: React.FC<PoliciesProps> = ({ page }) => {
  const content = {
    privacy: {
      title: "Privacy Policy",
      text: `We value your privacy. Future Seekers does not store user-uploaded content beyond the specified retention periods (3-12 months for subscribers, immediate for guests). We collect minimal data for account management and analytics via cookies to improve user experience. Third-party ad providers like Google AdSense may use DART cookies to serve ads based on your visit history.`
    },
    terms: {
      title: "Terms of Service",
      text: `By using Future Seekers, you agree not to process content that violates local or international laws. We are a media remastering tool; users assume 100% legal responsibility for the content they upload. Unauthorized scraping or bypassing of platform security measures is strictly prohibited.`
    },
    dmca: {
      title: "DMCA / Copyright Policy",
      text: `Future Seekers respects intellectual property rights. If you believe your copyright-protected work has been used on our platform without authorization, please email us at jeestsuman@gmail.com with proof of ownership and the offending material details. We do not host copyrighted videos from third-party platforms; we process user-uploaded files locally for enhancement purposes only.`
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-black mb-12 uppercase tracking-widest bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        {content[page].title}
      </h1>
      <div className="bg-slate-900/50 border border-white/5 rounded-[32px] p-12 leading-relaxed text-slate-400">
        <p className="mb-8">{content[page].text}</p>
        <h4 className="text-white font-black text-sm mb-4 uppercase">Last Updated: May 2024</h4>
        <p className="text-xs italic">For any questions regarding our compliance or data handling, please contact our support team.</p>
      </div>
    </div>
  );
};

export default Policies;
