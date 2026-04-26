export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} RootCare AI</p>
        <p className="footer-disclaimer">
          ⚕️ This is not a medical diagnosis tool. Always consult a qualified
          healthcare professional for medical advice.
        </p>
      </div>
    </footer>
  );
}
