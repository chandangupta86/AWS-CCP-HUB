import { useState, useRef } from "react";

export function useNavigation() {
  const [page, setPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const topRef = useRef(null);

  const navigate = (id) => {
    setPage(id);
    setMobileMenuOpen(false);
    setTimeout(() => topRef.current?.scrollTo({ top: 0, behavior: "smooth" }), 10);
  };

  return { page, navigate, mobileMenuOpen, setMobileMenuOpen, topRef };
}
