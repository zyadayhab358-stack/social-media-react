import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/react";
import { authContext } from "../contexts/authContext";
import ThemeToggle from "./ThemeToggle";
import { focusRing } from "../helpers/focusRing";

const navLinks = [
  { to: "/", label: "Feed" },
  { to: "/profile", label: "Profile" },
];

// Shared by the desktop bar and the mobile menu
function linkClass({ isActive }: { isActive: boolean }) {
  return `${focusRing} ${
    isActive
      ? "font-semibold text-primary"
      : "text-default-500 transition-colors hover:text-foreground"
  }`;
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useContext(authContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <HeroUiNavbar
      isBordered
      shouldHideOnScroll
      maxWidth="xl"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      {/* Mobile: hamburger (only useful when there are links to show) */}
      {isAuthenticated && (
        <NavbarContent className="sm:hidden" justify="start">
          <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
        </NavbarContent>
      )}

      <NavbarBrand>
        <Link to="/" aria-label="Circle home" className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="relative inline-block h-6 w-6 rounded-full border-[3px] border-primary"
          >
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-lg font-bold text-foreground">Circle</span>
        </Link>
      </NavbarBrand>

      {/* Desktop links (logged-in users only) */}
      {isAuthenticated && (
        <NavbarContent className="hidden gap-6 sm:flex" justify="center">
          {navLinks.map((link) => (
            <NavbarItem key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            </NavbarItem>
          ))}
        </NavbarContent>
      )}

      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeToggle />
        </NavbarItem>

        {isAuthenticated ? (
          <NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  aria-label="Open user menu"
                  className="transition-transform"
                  color="primary"
                  name={user?.name}
                  size="sm"
                  src={user?.photo}
                />
              </DropdownTrigger>

              <DropdownMenu aria-label="User menu" variant="flat">
                <DropdownItem
                  key="account"
                  isReadOnly
                  showDivider
                  textValue="Signed in account"
                  className="h-16 cursor-default gap-2 opacity-100"
                >
                  <p className="text-xs text-default-500">Signed in as</p>
                  <p className="truncate font-semibold">{user?.name}</p>
                  <p className="truncate text-xs text-default-500">{user?.email}</p>
                </DropdownItem>

                <DropdownItem key="profile" onPress={() => navigate("/profile")}>
                  My profile
                </DropdownItem>

                <DropdownItem key="logout" color="danger" className="text-danger" onPress={logout}>
                  Log out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        ) : (
          <>
            <NavbarItem>
              <Button as={Link} to="/auth/signin" variant="light" size="sm">
                Login
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button as={Link} to="/auth/signup" color="primary" size="sm">
                Sign up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>

      {/* Mobile menu */}
      {isAuthenticated && (
        <NavbarMenu>
          {navLinks.map((link) => (
            <NavbarMenuItem key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={linkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem>
            <button type="button" className="text-danger" onClick={logout}>
              Log out
            </button>
          </NavbarMenuItem>
        </NavbarMenu>
      )}
    </HeroUiNavbar>
  );
}