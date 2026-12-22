import {
  Accordion,
  AlertDialog,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  CodeBlock,
  Collapsible,
  CommandPalette,
  ContextMenu,
  Dialog,
  Drawer,
  Input,
  InputGroup,
  Kbd,
  Menu,
  OtpField,
  Popover,
  RadioGroup,
  ScrollArea,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Table,
  Tabs,
  Text,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
} from "@replicas/ui";
import type { CSSProperties, ReactNode } from "react";

// What each design.interfere.com example holds, rebuilt from the replicas' own parts.

const icons = {
  search: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2.13201 7.06275C2.13201 6.36649 2.26282 5.71455 2.52444 5.10691C2.78606 4.49505 3.14896 3.95704 3.61313 3.49287C4.0773 3.0287 4.6132 2.6658 5.22084 2.40418C5.8327 2.14256 6.48676 2.01175 7.18301 2.01175C7.87926 2.01175 8.53121 2.14256 9.13885 2.40418C9.75071 2.6658 10.2887 3.0287 10.7529 3.49287C11.2171 3.95704 11.58 4.49505 11.8416 5.10691C12.1032 5.71455 12.234 6.36649 12.234 7.06275C12.234 7.64085 12.1412 8.18941 11.9555 8.70844C11.7741 9.22746 11.5209 9.69796 11.196 10.1199L14.2911 13.2341C14.3586 13.3016 14.4093 13.3797 14.443 13.4683C14.481 13.5569 14.5 13.6518 14.5 13.7531C14.5 13.8924 14.4684 14.019 14.4051 14.1329C14.346 14.2468 14.2616 14.3354 14.1519 14.3987C14.0422 14.4662 13.9156 14.5 13.7721 14.5C13.6708 14.5 13.5738 14.481 13.4809 14.443C13.3923 14.4093 13.31 14.3565 13.2341 14.2848L10.1199 11.1643C9.7064 11.4597 9.25067 11.6918 8.75274 11.8606C8.25482 12.0294 7.73157 12.1137 7.18301 12.1137C6.48676 12.1137 5.8327 11.9829 5.22084 11.7213C4.6132 11.4597 4.0773 11.0968 3.61313 10.6326C3.14896 10.1685 2.78606 9.63256 2.52444 9.02492C2.26282 8.41306 2.13201 7.759 2.13201 7.06275ZM3.21437 7.06275C3.21437 7.61131 3.31564 8.12612 3.51818 8.60716C3.72495 9.08399 4.00978 9.50385 4.37268 9.86675C4.73979 10.2296 5.16176 10.5145 5.63859 10.7212C6.11964 10.928 6.63445 11.0314 7.18301 11.0314C7.73157 11.0314 8.24427 10.928 8.7211 10.7212C9.20214 10.5145 9.62412 10.2296 9.98701 9.86675C10.3499 9.50385 10.6347 9.08399 10.8415 8.60716C11.0483 8.12612 11.1517 7.61131 11.1517 7.06275C11.1517 6.51418 11.0483 6.00149 10.8415 5.52466C10.6347 5.04361 10.3499 4.62164 9.98701 4.25875C9.62412 3.89163 9.20214 3.6068 8.7211 3.40425C8.24427 3.19749 7.73157 3.0941 7.18301 3.0941C6.63445 3.0941 6.11964 3.19749 5.63859 3.40425C5.16176 3.6068 4.73979 3.89163 4.37268 4.25875C4.00978 4.62164 3.72495 5.04361 3.51818 5.52466C3.31564 6.00149 3.21437 6.51418 3.21437 7.06275Z" fill="currentColor" />
    </svg>
  ),
  inbox: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M4.60786 2.00006C3.72985 2.00006 2.95451 2.57271 2.6963 3.41189L1.08844 8.63744C1.02981 8.82799 1 9.02624 1 9.22561V12.0001C1 13.1046 1.89543 14.0001 3 14.0001H13C14.1046 14.0001 15 13.1046 15 12.0001V9.22561C15 9.02624 14.9702 8.82799 14.9116 8.63744L13.3037 3.41189C13.0455 2.57271 12.2701 2.00006 11.3921 2.00006H4.60786ZM13.823 8.50006L12.3479 3.70598C12.2188 3.28638 11.8311 3.00006 11.3921 3.00006H4.60786C4.16886 3.00006 3.78119 3.28638 3.65208 3.70598L2.17698 8.50006H4.07295C4.83049 8.50006 5.52302 8.92807 5.8618 9.60563L6.03262 9.94728C6.20202 10.2861 6.54828 10.5001 6.92705 10.5001H9.07295C9.45172 10.5001 9.79798 10.2861 9.96738 9.94728L10.1382 9.60563C10.477 8.92807 11.1695 8.50006 11.9271 8.50006H13.823Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 4.25C3 2.73122 4.23122 1.5 5.75 1.5C7.26878 1.5 8.5 2.73122 8.5 4.25C8.5 5.76878 7.26878 7 5.75 7C4.23122 7 3 5.76878 3 4.25Z" fill="currentColor" fillRule="evenodd" />
      <path d="M9.5 5.75C9.5 4.50736 10.5074 3.5 11.75 3.5C12.9926 3.5 14 4.50736 14 5.75C14 6.99264 12.9926 8 11.75 8C10.5074 8 9.5 6.99264 9.5 5.75Z" fill="currentColor" fillRule="evenodd" />
      <path d="M1 12.75C1 10.1266 3.12665 8 5.75 8C8.37335 8 10.5 10.1266 10.5 12.75V12.7517C10.5 12.7782 10.4998 12.8049 10.4993 12.8313C10.4964 13.0036 10.405 13.1623 10.2573 13.2512C8.94047 14.0441 7.39771 14.5 5.75 14.5C4.10229 14.5 2.55953 14.0441 1.24271 13.2512C1.09504 13.1623 1.00358 13.0036 1.00068 12.8313C1.00023 12.8043 1 12.7772 1 12.75Z" fill="currentColor" fillRule="evenodd" />
      <path d="M11.4999 12.7521C11.4999 12.7841 11.4996 12.8163 11.4991 12.8481C11.4953 13.0739 11.4408 13.2918 11.3438 13.488C11.4782 13.496 11.6136 13.5 11.7499 13.5C12.8137 13.5 13.8214 13.2535 14.7176 12.8142C14.8823 12.7334 14.9896 12.569 14.9971 12.3858C14.999 12.3407 14.9999 12.2955 14.9999 12.25C14.9999 10.4551 13.5448 9 11.7499 9C11.2523 9 10.7808 9.11184 10.3591 9.31177C11.0756 10.2708 11.4999 11.4608 11.4999 12.75V12.7521Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  companies: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M2 1.49988C1.72386 1.49988 1.5 1.72374 1.5 1.99988C1.5 2.27602 1.72386 2.49988 2 2.49988V13.4999H1.5C1.22386 13.4999 1 13.7237 1 13.9999C1 14.276 1.22386 14.4999 1.5 14.4999H10V2.49988C10.2761 2.49988 10.5 2.27602 10.5 1.99988C10.5 1.72374 10.2761 1.49988 10 1.49988H2ZM4.5 12.9999V11.4999C4.5 11.2237 4.72386 10.9999 5 10.9999H7C7.27614 10.9999 7.5 11.2237 7.5 11.4999V12.9999C7.5 13.276 7.27614 13.4999 7 13.4999H5C4.72386 13.4999 4.5 13.276 4.5 12.9999ZM4 4.49988C4 4.22374 4.22386 3.99988 4.5 3.99988H5C5.27614 3.99988 5.5 4.22374 5.5 4.49988C5.5 4.77602 5.27614 4.99988 5 4.99988H4.5C4.22386 4.99988 4 4.77602 4 4.49988ZM4.5 5.99988C4.22386 5.99988 4 6.22374 4 6.49988C4 6.77602 4.22386 6.99988 4.5 6.99988H5C5.27614 6.99988 5.5 6.77602 5.5 6.49988C5.5 6.22374 5.27614 5.99988 5 5.99988H4.5ZM4 8.49988C4 8.22374 4.22386 7.99988 4.5 7.99988H5C5.27614 7.99988 5.5 8.22374 5.5 8.49988C5.5 8.77602 5.27614 8.99988 5 8.99988H4.5C4.22386 8.99988 4 8.77602 4 8.49988ZM7 3.99988C6.72386 3.99988 6.5 4.22374 6.5 4.49988C6.5 4.77602 6.72386 4.99988 7 4.99988H7.5C7.77614 4.99988 8 4.77602 8 4.49988C8 4.22374 7.77614 3.99988 7.5 3.99988H7ZM6.5 6.49988C6.5 6.22374 6.72386 5.99988 7 5.99988H7.5C7.77614 5.99988 8 6.22374 8 6.49988C8 6.77602 7.77614 6.99988 7.5 6.99988H7C6.72386 6.99988 6.5 6.77602 6.5 6.49988ZM7 7.99988C6.72386 7.99988 6.5 8.22374 6.5 8.49988C6.5 8.77602 6.72386 8.99988 7 8.99988H7.5C7.77614 8.99988 8 8.77602 8 8.49988C8 8.22374 7.77614 7.99988 7.5 7.99988H7Z" fill="currentColor" fillRule="evenodd" />
      <path clipRule="evenodd" d="M11 4.49988V14.4999H14.5C14.7761 14.4999 15 14.276 15 13.9999C15 13.7237 14.7761 13.4999 14.5 13.4999H14V5.49988C14.2761 5.49988 14.5 5.27602 14.5 4.99988C14.5 4.72374 14.2761 4.49988 14 4.49988H11ZM12 7.49988C12 7.22374 12.2239 6.99988 12.5 6.99988H12.505C12.7811 6.99988 13.005 7.22374 13.005 7.49988V7.50488C13.005 7.78102 12.7811 8.00488 12.505 8.00488H12.5C12.2239 8.00488 12 7.78102 12 7.50488V7.49988ZM12.5 8.99988C12.2239 8.99988 12 9.22374 12 9.49988V9.50488C12 9.78102 12.2239 10.0049 12.5 10.0049H12.505C12.7811 10.0049 13.005 9.78102 13.005 9.50488V9.49988C13.005 9.22374 12.7811 8.99988 12.505 8.99988H12.5ZM12 11.4999C12 11.2237 12.2239 10.9999 12.5 10.9999H12.505C12.7811 10.9999 13.005 11.2237 13.005 11.4999V11.5049C13.005 11.781 12.7811 12.0049 12.505 12.0049H12.5C12.2239 12.0049 12 11.781 12 11.5049V11.4999Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  services: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3.71094 3.10482C3.96234 3.03648 4.22686 3 4.49991 3H11.4999C11.773 3 12.0375 3.03648 12.2889 3.10483C11.9604 2.44969 11.2827 2 10.4999 2H5.49991C4.71714 2 4.0394 2.44969 3.71094 3.10482Z" fill="currentColor" fillRule="evenodd" />
      <path d="M1.5 8C1.5 6.89543 2.39543 6 3.5 6H12.5C13.6046 6 14.5 6.89543 14.5 8V12C14.5 13.1046 13.6046 14 12.5 14H3.5C2.39543 14 1.5 13.1046 1.5 12V8Z" fill="currentColor" fillRule="evenodd" />
      <path d="M3.49991 5C3.22686 5 2.96234 5.03648 2.71094 5.10482C3.0394 4.44969 3.71714 4 4.49991 4H11.4999C12.2827 4 12.9604 4.44969 13.2889 5.10483C13.0375 5.03648 12.773 5 12.4999 5H3.49991Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  profile: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M12.4569 12.7314C13.7148 11.5461 14.5 9.86474 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 9.86474 2.28524 11.5461 3.54308 12.7314C4.70675 13.828 6.27489 14.5 8 14.5C9.72511 14.5 11.2933 13.828 12.4569 12.7314ZM4.09675 11.8749C5.01308 10.7319 6.42107 10 8 10C9.57893 10 10.9869 10.7319 11.9033 11.8749C10.9068 12.8785 9.526 13.5 8 13.5C6.474 13.5 5.09315 12.8785 4.09675 11.8749ZM10.5 6C10.5 7.38071 9.38071 8.5 8 8.5C6.61929 8.5 5.5 7.38071 5.5 6C5.5 4.61929 6.61929 3.5 8 3.5C9.38071 3.5 10.5 4.61929 10.5 6Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  workspace: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M2 1.49988C1.72386 1.49988 1.5 1.72374 1.5 1.99988C1.5 2.27602 1.72386 2.49988 2 2.49988V13.4999H1.5C1.22386 13.4999 1 13.7237 1 13.9999C1 14.276 1.22386 14.4999 1.5 14.4999H10V2.49988C10.2761 2.49988 10.5 2.27602 10.5 1.99988C10.5 1.72374 10.2761 1.49988 10 1.49988H2ZM4.5 12.9999V11.4999C4.5 11.2237 4.72386 10.9999 5 10.9999H7C7.27614 10.9999 7.5 11.2237 7.5 11.4999V12.9999C7.5 13.276 7.27614 13.4999 7 13.4999H5C4.72386 13.4999 4.5 13.276 4.5 12.9999ZM4 4.49988C4 4.22374 4.22386 3.99988 4.5 3.99988H5C5.27614 3.99988 5.5 4.22374 5.5 4.49988C5.5 4.77602 5.27614 4.99988 5 4.99988H4.5C4.22386 4.99988 4 4.77602 4 4.49988ZM4.5 5.99988C4.22386 5.99988 4 6.22374 4 6.49988C4 6.77602 4.22386 6.99988 4.5 6.99988H5C5.27614 6.99988 5.5 6.77602 5.5 6.49988C5.5 6.22374 5.27614 5.99988 5 5.99988H4.5ZM4 8.49988C4 8.22374 4.22386 7.99988 4.5 7.99988H5C5.27614 7.99988 5.5 8.22374 5.5 8.49988C5.5 8.77602 5.27614 8.99988 5 8.99988H4.5C4.22386 8.99988 4 8.77602 4 8.49988ZM7 3.99988C6.72386 3.99988 6.5 4.22374 6.5 4.49988C6.5 4.77602 6.72386 4.99988 7 4.99988H7.5C7.77614 4.99988 8 4.77602 8 4.49988C8 4.22374 7.77614 3.99988 7.5 3.99988H7ZM6.5 6.49988C6.5 6.22374 6.72386 5.99988 7 5.99988H7.5C7.77614 5.99988 8 6.22374 8 6.49988C8 6.77602 7.77614 6.99988 7.5 6.99988H7C6.72386 6.99988 6.5 6.77602 6.5 6.49988ZM7 7.99988C6.72386 7.99988 6.5 8.22374 6.5 8.49988C6.5 8.77602 6.72386 8.99988 7 8.99988H7.5C7.77614 8.99988 8 8.77602 8 8.49988C8 8.22374 7.77614 7.99988 7.5 7.99988H7Z" fill="currentColor" fillRule="evenodd" />
      <path clipRule="evenodd" d="M11 4.49988V14.4999H14.5C14.7761 14.4999 15 14.276 15 13.9999C15 13.7237 14.7761 13.4999 14.5 13.4999H14V5.49988C14.2761 5.49988 14.5 5.27602 14.5 4.99988C14.5 4.72374 14.2761 4.49988 14 4.49988H11ZM12 7.49988C12 7.22374 12.2239 6.99988 12.5 6.99988H12.505C12.7811 6.99988 13.005 7.22374 13.005 7.49988V7.50488C13.005 7.78102 12.7811 8.00488 12.505 8.00488H12.5C12.2239 8.00488 12 7.78102 12 7.50488V7.49988ZM12.5 8.99988C12.2239 8.99988 12 9.22374 12 9.49988V9.50488C12 9.78102 12.2239 10.0049 12.5 10.0049H12.505C12.7811 10.0049 13.005 9.78102 13.005 9.50488V9.49988C13.005 9.22374 12.7811 8.99988 12.505 8.99988H12.5ZM12 11.4999C12 11.2237 12.2239 10.9999 12.5 10.9999H12.505C12.7811 10.9999 13.005 11.2237 13.005 11.4999V11.5049C13.005 11.781 12.7811 12.0049 12.505 12.0049H12.5C12.2239 12.0049 12 11.781 12 11.5049V11.4999Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  team: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M3 2.50006C1.89543 2.50006 1 3.39549 1 4.50006V11.5001C1 12.6046 1.89543 13.5001 3 13.5001H13C14.1046 13.5001 15 12.6046 15 11.5001V4.50006C15 3.39549 14.1046 2.50006 13 2.50006H3ZM5.75 4.50006C4.92157 4.50006 4.25 5.17163 4.25 6.00006C4.25 6.82849 4.92157 7.50006 5.75 7.50006C6.57843 7.50006 7.25 6.82849 7.25 6.00006C7.25 5.17163 6.57843 4.50006 5.75 4.50006ZM3.16794 10.3019C3.55393 9.25104 4.56362 8.50006 5.74997 8.50006C6.93633 8.50006 7.94601 9.25104 8.332 10.3019C8.41808 10.5363 8.31809 10.7982 8.09774 10.9156C7.39719 11.2888 6.59751 11.5001 5.74997 11.5001C4.90243 11.5001 4.10275 11.2888 3.40221 10.9156C3.18185 10.7982 3.08186 10.5363 3.16794 10.3019ZM10 5.50006C9.72386 5.50006 9.5 5.72392 9.5 6.00006C9.5 6.2762 9.72386 6.50006 10 6.50006H12.5C12.7761 6.50006 13 6.2762 13 6.00006C13 5.72392 12.7761 5.50006 12.5 5.50006H10ZM9.5 8.00006C9.5 7.72392 9.72386 7.50006 10 7.50006H12.5C12.7761 7.50006 13 7.72392 13 8.00006C13 8.2762 12.7761 8.50006 12.5 8.50006H10C9.72386 8.50006 9.5 8.2762 9.5 8.00006ZM10 9.50006C9.72386 9.50006 9.5 9.72392 9.5 10.0001C9.5 10.2762 9.72386 10.5001 10 10.5001H12.5C12.7761 10.5001 13 10.2762 13 10.0001C13 9.72392 12.7761 9.50006 12.5 9.50006H10Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  help: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M7.6162 12.5416C7.99247 12.5418 8.29774 12.8469 8.29774 13.2232V13.2303C8.29758 13.6064 7.99238 13.9116 7.6162 13.9118H7.6091C7.2328 13.9118 6.92772 13.6065 6.92757 13.2303V13.2232C6.92757 12.8468 7.2327 12.5416 7.6091 12.5416H7.6162ZM6.92757 10.497V9.8155C6.92757 8.65323 7.89071 7.90042 8.6314 7.54195C8.79725 7.46166 8.95114 7.36124 9.08842 7.24112C9.8427 6.58111 9.8427 5.55304 9.08842 4.89303C8.28084 4.18639 6.93837 4.18654 6.13068 4.89303C5.84741 5.14089 5.41658 5.1124 5.16872 4.82913C4.92088 4.54586 4.94935 4.11503 5.23261 3.86718C6.55411 2.71087 8.66401 2.71101 9.9856 3.86718C11.3605 5.07025 11.3605 7.0639 9.9856 8.26697C9.75246 8.47092 9.49578 8.63823 9.22508 8.76924C8.61054 9.06666 8.29064 9.47217 8.29064 9.8155V10.497C8.29064 10.8734 7.9855 11.1786 7.6091 11.1786C7.2328 11.1785 6.92757 10.8734 6.92757 10.497Z" fill="currentColor" />
    </svg>
  ),
  enter: (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path clipRule="evenodd" d="M16.25 3C15.8358 3 15.5 3.33579 15.5 3.75V11.25H4.56066L6.53033 9.28033C6.82322 8.98744 6.82322 8.51256 6.53033 8.21967C6.23744 7.92678 5.76256 7.92678 5.46967 8.21967L2.21967 11.4697C1.92678 11.7626 1.92678 12.2374 2.21967 12.5303L5.46967 15.7803C5.76256 16.0732 6.23744 16.0732 6.53033 15.7803C6.82322 15.4874 6.82322 15.0126 6.53033 14.7197L4.56066 12.75H16.25C16.6642 12.75 17 12.4142 17 12V3.75C17 3.33579 16.6642 3 16.25 3Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  logo: (
    <svg viewBox="0 0 80 60" fill="currentColor" aria-hidden>
      <rect height="3" width="3.01887" x="0" y="28.5" />
      <rect height="6" width="6.0378" x="10.566" y="15" />
      <rect height="6" width="6.0378" x="10.566" y="39" />
      <rect height="10" width="10.0629" x="20.6289" y="1" />
      <rect height="6" width="6.0377" x="22.6415" y="27" />
      <rect height="10" width="10.0629" x="20.6289" y="49" />
      <rect height="10" width="10.0629" x="32.7044" y="13" />
      <rect height="10" width="10.0629" x="32.7044" y="37" />
      <rect height="12" width="12.0755" x="43.7736" y="0" />
      <rect height="10" width="10.0629" x="44.7799" y="25" />
      <rect height="12" width="12.0755" x="43.7736" y="48" />
      <rect height="12" width="12.0754" x="55.8491" y="12" />
      <rect height="12" width="12.0754" x="55.8491" y="36" />
      <rect height="12" width="12.0755" x="67.9245" y="24" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3.64645 3.64645C3.84171 3.45118 4.15829 3.45118 4.35355 3.64645L8 7.29289L11.6464 3.64645C11.8417 3.45119 12.1583 3.45119 12.3536 3.64645C12.5488 3.84171 12.5488 4.15829 12.3536 4.35355L8.70711 8L12.3536 11.6464C12.5488 11.8417 12.5488 12.1583 12.3536 12.3536C12.1583 12.5488 11.8417 12.5488 11.6464 12.3536L8 8.70711L4.35355 12.3536C4.15829 12.5488 3.84171 12.5488 3.64645 12.3536C3.45118 12.1583 3.45118 11.8417 3.64645 11.6464L7.29289 8L3.64645 4.35355C3.45118 4.15829 3.45118 3.84171 3.64645 3.64645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M12 4.2227C12.1532 3.99294 12.4636 3.93085 12.6933 4.08403C12.9231 4.23721 12.9852 4.54762 12.832 4.77739L7.91596 11.9001C7.83291 12.0247 7.6984 12.1053 7.54942 12.1201C7.40035 12.1349 7.25235 12.0822 7.14643 11.9763L3.79297 8.62284C3.59771 8.42758 3.59771 8.11107 3.79297 7.91581C3.98823 7.72055 4.30474 7.72055 4.5 7.91581L7.42182 10.8376L12 4.2227Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M8 2.5C8.27614 2.5 8.5 2.72386 8.5 3V7.5H13C13.2761 7.5 13.5 7.72386 13.5 8C13.5 8.27614 13.2761 8.5 13 8.5H8.5V13C8.5 13.2761 8.27614 13.5 8 13.5C7.72386 13.5 7.5 13.2761 7.5 13V8.5H3C2.72386 8.5 2.5 8.27614 2.5 8C2.5 7.72386 2.72386 7.5 3 7.5H7.5V3C7.5 2.72386 7.72386 2.5 8 2.5Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M3 10C3 9.58579 3.33579 9.25 3.75 9.25L14.3879 9.25L10.2302 5.29062C9.93159 5.00353 9.92228 4.52875 10.2094 4.23017C10.4965 3.93159 10.9713 3.92228 11.2698 4.20937L16.7698 9.45937C16.9169 9.60078 17 9.79599 17 10C17 10.204 16.9169 10.3992 16.7698 10.5406L11.2698 15.7906C10.9713 16.0777 10.4965 16.0684 10.2094 15.7698C9.92228 15.4713 9.93159 14.9965 10.2302 14.7094L14.3879 10.75L3.75 10.75C3.33579 10.75 3 10.4142 3 10Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M13.2678 2.73223C12.2915 1.75592 10.7085 1.75592 9.73223 2.73223L6.73223 5.73223C5.75592 6.70854 5.75592 8.29146 6.73223 9.26777C6.93948 9.47501 7.17318 9.63769 7.42202 9.75656C7.67119 9.87559 7.77669 10.1741 7.65766 10.4232C7.53863 10.6724 7.24014 10.7779 6.99097 10.6589C6.64113 10.4918 6.31375 10.2635 6.02513 9.97487C4.65829 8.60804 4.65829 6.39196 6.02513 5.02513L9.02513 2.02513C10.392 0.658291 12.608 0.658291 13.9749 2.02513C15.3417 3.39196 15.3417 5.60804 13.9749 6.97487L12.8036 8.14619C12.6083 8.34145 12.2917 8.34145 12.0965 8.14619C11.9012 7.95093 11.9012 7.63434 12.0965 7.43908L13.2678 6.26777C14.2441 5.29146 14.2441 3.70854 13.2678 2.73223ZM8.34234 5.57676C8.46137 5.32759 8.75986 5.22208 9.00903 5.34112C9.35888 5.50824 9.68625 5.7365 9.97487 6.02513C11.3417 7.39196 11.3417 9.60804 9.97487 10.9749L6.97487 13.9749C5.60804 15.3417 3.39196 15.3417 2.02513 13.9749C0.658291 12.608 0.658291 10.392 2.02513 9.02513L3.19644 7.85381C3.3917 7.65855 3.70828 7.65855 3.90355 7.85381C4.09881 8.04907 4.09881 8.36566 3.90355 8.56092L2.73223 9.73223C1.75592 10.7085 1.75592 12.2915 2.73223 13.2678C3.70854 14.2441 5.29146 14.2441 6.26777 13.2678L9.26777 10.2678C10.2441 9.29146 10.2441 7.70854 9.26777 6.73223C9.06052 6.52499 8.82682 6.36232 8.57798 6.24345C8.32881 6.12441 8.22331 5.82593 8.34234 5.57676Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  open: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M10.5 1.5L14 1.5C14.1326 1.5 14.2598 1.55268 14.3536 1.64645C14.4473 1.74021 14.5 1.86739 14.5 2V5.5C14.5 5.77614 14.2761 6 14 6C13.7239 6 13.5 5.77614 13.5 5.5V3.20711L5.35355 11.3536C5.15829 11.5488 4.84171 11.5488 4.64645 11.3536C4.45118 11.1583 4.45118 10.8417 4.64645 10.6464L12.7929 2.5L10.5 2.5C10.2239 2.5 10 2.27614 10 2C10 1.72386 10.2239 1.5 10.5 1.5ZM3.5 4.5C2.94772 4.5 2.5 4.94772 2.5 5.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H10.5C11.0523 13.5 11.5 13.0523 11.5 12.5V7C11.5 6.72386 11.7239 6.5 12 6.5C12.2761 6.5 12.5 6.72386 12.5 7V12.5C12.5 13.6046 11.6046 14.5 10.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V5.5C1.5 4.39543 2.39543 3.5 3.5 3.5H9C9.27614 3.5 9.5 3.72386 9.5 4C9.5 4.27614 9.27614 4.5 9 4.5H3.5Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <path clipRule="evenodd" d="M11.0001 2.98521V3.13641C11.6366 3.19467 12.2678 3.27129 12.8932 3.36574C13.1247 3.40071 13.3555 3.43812 13.5854 3.47795C13.8575 3.52509 14.0399 3.78387 13.9927 4.05596C13.9456 4.32805 13.6868 4.51041 13.4147 4.46328C13.3683 4.45524 13.3219 4.44731 13.2754 4.43947L12.6051 13.1531C12.525 14.1951 11.6561 14.9998 10.611 14.9998H5.38913C4.34406 14.9998 3.47517 14.1951 3.39502 13.1531L2.72474 4.43947C2.67826 4.4473 2.63183 4.45524 2.58542 4.46328C2.31333 4.51041 2.05455 4.32805 2.00742 4.05596C1.96029 3.78387 2.14265 3.52509 2.41474 3.47795C2.64467 3.43812 2.87543 3.40071 3.10699 3.36574C3.73239 3.27129 4.3636 3.19467 5.00008 3.13641V2.98521C5.00008 1.94223 5.80844 1.05188 6.87704 1.01769C7.24994 1.00577 7.62432 0.999756 8.00008 0.999756C8.37585 0.999756 8.75022 1.00577 9.12313 1.01769C10.1917 1.05188 11.0001 1.94223 11.0001 2.98521ZM6.90901 2.01718C7.27126 2.00559 7.63498 1.99976 8.00008 1.99976C8.36518 1.99976 8.7289 2.00559 9.09115 2.01718C9.59423 2.03328 10.0001 2.45571 10.0001 2.98521V3.0603C9.33851 3.02013 8.67164 2.99976 8.00008 2.99976C7.32852 2.99976 6.66166 3.02013 6.00008 3.0603V2.98521C6.00008 2.45571 6.40593 2.03328 6.90901 2.01718ZM6.67248 5.98054C6.66187 5.7046 6.42957 5.48951 6.15364 5.50013C5.8777 5.51074 5.66261 5.74303 5.67322 6.01897L5.90399 12.019C5.9146 12.2949 6.1469 12.51 6.42284 12.4994C6.69878 12.4888 6.91386 12.2565 6.90325 11.9805L6.67248 5.98054ZM10.3263 6.01897C10.3369 5.74303 10.1219 5.51074 9.84591 5.50013C9.56998 5.48951 9.33768 5.7046 9.32707 5.98054L9.0963 11.9805C9.08568 12.2565 9.30077 12.4888 9.57671 12.4994C9.85265 12.51 10.0849 12.2949 10.0956 12.019L10.3263 6.01897Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  ),
};

const sized = (icon: ReactNode, size: number, style?: CSSProperties) => (
  <span style={{ display: "flex", flexShrink: 0, width: size, height: size, ...style }}>{icon}</span>
);

const body: CSSProperties = { margin: 0, fontSize: "var(--font-size-small)", fontWeight: "var(--font-weight-normal)", lineHeight: "20px" };

export const CardSpecimen = () => (
  <Card.Root style={{ width: 234.66, padding: 16 }}>
    <p style={body}>Subtle</p>
  </Card.Root>
);

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
];

export const SelectSpecimen = () => (
  <div style={{ width: 320 }}>
    <Select.Root items={frameworks} defaultValue="react">
      <Select.Trigger aria-label="Framework" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {frameworks.map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  </div>
);

const menuLabel: CSSProperties = {
  margin: 0,
  padding: "6px 8px 2px",
  color: "var(--color-secondary-foreground)",
  fontSize: "var(--font-scale-01)",
  fontWeight: 600,
  lineHeight: "16px",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
};

export const MenuSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup style={{ width: 224 }}>
      <p style={menuLabel}>Actions</p>
      <Menu.Item>Edit</Menu.Item>
      <Menu.Item>Duplicate</Menu.Item>
      <Menu.Separator />
      <Menu.Item style={{ color: "var(--tomato-a11)" }}>Delete</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

const issues = [
  ["Checkout fails with an expired card", "Active", "38", "2 days ago"],
  ["Search results load twice", "In Recovery", "112", "5 days ago"],
  ["Invite link opens the wrong workspace", "Needs attention", "9", "1 week ago"],
  ["Avatar upload times out", "Resolved", "4", "3 weeks ago"],
];

export const TableSpecimen = () => (
  <div style={{ width: 728 }}>
    <Table.Root>
      <Table.Header>
        <Table.Row>
          {["Problem", "Status", "Sessions", "First seen"].map((name) => (
            <Table.Head key={name}>{name}</Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {issues.map((cells) => (
          <Table.Row key={cells[0]}>
            {cells.map((cell) => (
              <Table.Cell key={cell}>{cell}</Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </div>
);

export const DialogSpecimen = () => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button>Invite</Button>} />
    <Dialog.Popup>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingRight: 32 }}>
        <Dialog.Title>Invitation sent</Dialog.Title>
        <p style={body}>Your teammate will get an email with a link to join.</p>
      </div>
      <Dialog.Close
        aria-label="Close"
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 24,
          height: 24,
          padding: 0,
          border: 0,
          borderRadius: 6,
          background: "none",
          color: "inherit",
        }}
      >
        {sized(icons.close, 16)}
      </Dialog.Close>
    </Dialog.Popup>
  </Dialog.Root>
);

const row: CSSProperties = {
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  gap: 6,
  height: 28,
  padding: "0 8px",
  borderRadius: 6,
  fontWeight: "var(--font-weight-semimedium)",
};
const hairline = "0.5px solid var(--color-border-default)";

const person = (name: string, initials: string, chosen?: boolean) => (
  <div key={name} style={chosen ? { ...row, background: "var(--color-transparent-hover)" } : row}>
    <Avatar.Root size="xs">
      <Avatar.Fallback>{initials}</Avatar.Fallback>
    </Avatar.Root>
    {name}
    {chosen ? sized(icons.check, 16, { marginLeft: "auto", color: "var(--color-secondary-foreground)" }) : null}
  </div>
);

export const PopoverSpecimen = () => (
  <Popover.Root>
    <Popover.Trigger render={<Button>Assign</Button>} />
    <Popover.Popup style={{ gap: 0, width: 224, padding: 0 }}>
      <div
        style={{
          boxSizing: "border-box",
          height: 32,
          padding: "5.5px 12px",
          borderBottom: hairline,
          color: "var(--color-secondary-foreground)",
          fontWeight: "var(--font-weight-semimedium)",
        }}
      >
        Assign to…
      </div>
      <div style={{ padding: 4 }}>{person("Jakub Krehel", "JK", true)}</div>
      <div style={{ flexShrink: 0, height: 0.5, background: "var(--color-border-default)" }} />
      <div style={{ padding: 4 }}>
        {person("Luke Shiels", "LS")}
        {person("Paul Faivret", "PF")}
        {person("Philip Snyder", "PS")}
      </div>
      <div style={{ boxSizing: "border-box", height: 37, padding: 4, borderTop: hairline, background: "var(--surface-bg)" }}>
        <div style={row}>
          <span style={{ width: 16 }} />
          Clear assignee
        </div>
      </div>
    </Popover.Popup>
  </Popover.Root>
);

export const DrawerSpecimen = () => (
  <Drawer.Root swipeDirection="down">
    <Drawer.Trigger render={<Button>Open</Button>} />
    <Drawer.Popup>
      <div style={{ boxSizing: "border-box", display: "flex", flexDirection: "column", width: "100%", maxWidth: 512, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "4px 20px" }}>
          <Drawer.Title>Details</Drawer.Title>
          <p style={{ ...body, color: "var(--color-tertiary-foreground)" }}>Review the details, then close this panel.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: 20 }}>
          <Drawer.Close render={<Button variant="tertiary" size="xl" />}>Close</Drawer.Close>
        </div>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

function Invite() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "Invitation sent" })}>Invite</Button>;
}

export const ToastSpecimen = () => (
  <Toast.Provider>
    <Invite />
  </Toast.Provider>
);

type Entry = { value: string; label: string; icon: ReactNode; keys: string };
type Group = { value: string; items: Entry[] };
const groups: Group[] = [
  {
    value: "Navigation",
    items: [
      { value: "inbox", label: "Go to inbox", icon: icons.inbox, keys: "GH" },
      { value: "users", label: "Go to users", icon: icons.users, keys: "GU" },
      { value: "companies", label: "Go to companies", icon: icons.companies, keys: "GC" },
      { value: "services", label: "Go to services", icon: icons.services, keys: "GF" },
    ],
  },
  {
    value: "Settings",
    items: [
      { value: "profile", label: "Profile", icon: icons.profile, keys: "GP" },
      { value: "workspace", label: "Workspace", icon: icons.workspace, keys: "GW" },
      { value: "team", label: "Team", icon: icons.team, keys: "GT" },
    ],
  },
  { value: "Help", items: [{ value: "help", label: "Open Help Center", icon: icons.help, keys: "GS" }] },
];

const hint = (keys: ReactNode, label: string) => (
  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <span style={{ display: "flex", gap: 2 }}>{keys}</span>
    <span>{label}</span>
  </span>
);

export const CommandPaletteSpecimen = () => (
  <CommandPalette.Root>
    <CommandPalette.Trigger render={<Button />}>Search</CommandPalette.Trigger>
    <CommandPalette.Popup items={groups}>
      <CommandPalette.Input placeholder="Type a command or search…" />
      <CommandPalette.List>
        {(group: Group) => (
          <CommandPalette.Group key={group.value} items={group.items}>
            <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
            <CommandPalette.Collection>
              {(item: Entry) => (
                <CommandPalette.Item
                  key={item.value}
                  value={item}
                  icon={item.icon}
                  shortcut={[...item.keys].map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                >
                  {item.label}
                </CommandPalette.Item>
              )}
            </CommandPalette.Collection>
          </CommandPalette.Group>
        )}
      </CommandPalette.List>
      <CommandPalette.Footer>
        {hint([<Kbd key="up">↑</Kbd>, <Kbd key="down">↓</Kbd>], "Navigate")}
        {hint(<Kbd>{sized(icons.enter, 12)}</Kbd>, "Select")}
        {hint(<Kbd style={{ padding: "0 6px 1px", textTransform: "lowercase" }}>esc</Kbd>, "Close")}
        {sized(icons.logo, 28, { alignItems: "center", boxSizing: "border-box", height: 14, width: 18.67, margin: "0 4.67px 0 auto", color: "var(--gray-a7)" })}
      </CommandPalette.Footer>
    </CommandPalette.Popup>
  </CommandPalette.Root>
);

export const ScrollAreaSpecimen = () => (
  <ScrollArea.Root style={{ width: 728, height: 192 }}>
    <ScrollArea.Viewport>
      <ScrollArea.Content style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {Array.from({ length: 25 }, (_, index) => (
          <p key={index} style={body}>
            Item {index + 1}
          </p>
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical" />
  </ScrollArea.Root>
);

const inline: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 };
const column: CSSProperties = { display: "flex", flexDirection: "column", gap: 12 };

export const ButtonVariantsSpecimen = () => (
  <div style={inline}>
    <Button variant="tertiary" size="md">
      Tertiary
    </Button>
    <Button variant="brand" size="md">
      Brand
    </Button>
    <Button variant="danger" size="md">
      Danger
    </Button>
    <Button variant="danger-subtle" size="md">
      Danger subtle
    </Button>
    <Button variant="warning" size="md">
      Warning
    </Button>
    <Button variant="transparent" size="md">
      Transparent
    </Button>
  </div>
);

export const ButtonSizesSpecimen = () => (
  <div style={inline}>
    <Button variant="primary" size="sm">
      Small
    </Button>
    <Button variant="primary" size="lg">
      Large
    </Button>
    <Button variant="primary" size="xl">
      Extra Large
    </Button>
  </div>
);

export const ButtonIconsSpecimen = () => (
  <div style={inline}>
    <Button variant="primary" size="md">
      {icons.plus}
      Leading icon
    </Button>
    <Button variant="primary" size="md">
      Trailing icon
      {icons.arrow}
    </Button>
    {["xs", "sm", "md", "lg", "xl"].map((size) => (
      <Button key={size} iconOnly size={size} aria-label="Add item">
        {icons.plus}
      </Button>
    ))}
  </div>
);

export const ButtonStatesSpecimen = () => (
  <div style={inline}>
    {["primary", "secondary"].map((variant) => (
      <div key={variant} style={inline}>
        <Button variant={variant} size="md" loading>
          Pending
        </Button>
        <Button variant={variant} size="md" disabled>
          Disabled
        </Button>
      </div>
    ))}
  </div>
);

export const BadgeVariantsSpecimen = () => (
  <div style={inline}>
    {["transparent", "inverted", "outline", "danger", "brand"].map((variant) => (
      <Badge key={variant} variant={variant} size="md">
        {variant}
      </Badge>
    ))}
  </div>
);

export const BadgeSizesSpecimen = () => (
  <div style={inline}>
    <Badge size="sm">Small</Badge>
    <Badge size="lg">Large</Badge>
    <Badge size="sm" variant="enterprise">
      Enterprise
    </Badge>
  </div>
);

export const CardSurfacesSpecimen = () => (
  <div style={{ display: "flex", gap: 12 }}>
    {["strong", "container"].map((variant) => (
      <Card.Root key={variant} variant={variant} style={{ width: 234.66, padding: 16 }}>
        <p style={body}>{variant}</p>
      </Card.Root>
    ))}
  </div>
);

export const TabsUnderlineSpecimen = () => (
  <div style={{ width: 728 }}>
    <Tabs.Root defaultValue="overview">
      <Tabs.List variant="underline">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        <Tabs.Tab value="releases">Releases</Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  </div>
);

export const TabsSizesSpecimen = () => (
  <div style={{ ...column, alignItems: "flex-start" }}>
    {["sm", "lg", "xl", "2xl"].map((size) => (
      <Tabs.Root key={size} defaultValue="size">
        <Tabs.List size={size}>
          <Tabs.Tab value="size">{size}</Tabs.Tab>
          <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))}
  </div>
);

export const ToggleGroupSpecimen = () => (
  <ToggleGroup size="md" defaultValue={["monthly"]} aria-label="Billing period">
    <Toggle value="monthly">Monthly</Toggle>
    <Toggle value="yearly">Yearly</Toggle>
  </ToggleGroup>
);

export const CollapsibleSpecimen = () => (
  <div style={{ width: 728 }}>
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger>Toggle content</Collapsible.Trigger>
      <Collapsible.Panel style={{ marginTop: 8 }}>
        <div
          style={{
            ...body,
            padding: "12px 16px",
            border: "1px dashed var(--color-border-default)",
            borderRadius: 10,
            backgroundColor: "var(--color-component-on-container-subtle)",
          }}
        >
          This section starts open.
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  </div>
);

export const ContextMenuSpecimen = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger style={{ width: 300, height: 120 }}>Right-click</ContextMenu.Trigger>
    <ContextMenu.Popup style={{ width: 224 }}>
      <p style={menuLabel}>Problem</p>
      <ContextMenu.Item>
        {icons.copy}
        Copy link
      </ContextMenu.Item>
      <ContextMenu.Item>
        {icons.open}
        Open in new tab
      </ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item disabled>
        {icons.trash}
        Delete
      </ContextMenu.Item>
    </ContextMenu.Popup>
  </ContextMenu.Root>
);

export const MenuShortcutsSpecimen = () => (
  <Menu.Root>
    <Menu.Trigger render={<Button>Account</Button>} />
    <Menu.Popup style={{ width: 224 }}>
      <Menu.Item shortcut="⌘Z">Undo</Menu.Item>
      <Menu.Item shortcut="⇧⌘Z">Redo</Menu.Item>
      <Menu.Separator />
      <Menu.Item shortcut="⌘X">Cut</Menu.Item>
      <Menu.Item shortcut="⌘C">Copy</Menu.Item>
      <Menu.Item shortcut="⌘V">Paste</Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

export const InputVariantsSpecimen = () => (
  <div style={{ ...column, width: 320 }}>
    <Input variant="ghost" size="lg" placeholder="Ghost" />
    <Input size="sm" placeholder="Small" />
    <Input size="lg" placeholder="Large" />
    <Input size="xl" placeholder="Extra Large" />
    <Input size="lg" placeholder="Disabled" disabled />
    <Input size="lg" placeholder="Invalid" aria-invalid />
  </div>
);

export const InputGroupSpecimen = () => (
  <div style={{ ...column, width: 320 }}>
    <InputGroup.Root size="lg">
      <InputGroup.Addon>https://</InputGroup.Addon>
      <InputGroup.Input placeholder="example.com" />
    </InputGroup.Root>
    <InputGroup.Root size="lg">
      <InputGroup.Input defaultValue="30" />
      <InputGroup.Addon>seconds</InputGroup.Addon>
    </InputGroup.Root>
    <InputGroup.Root size="lg">
      <InputGroup.Addon>{icons.search}</InputGroup.Addon>
      <InputGroup.Input placeholder="Search…" />
    </InputGroup.Root>
  </div>
);

export const SelectSizesSpecimen = () => (
  <div style={{ ...column, width: 320 }}>
    {["sm", "md", "xl"].map((size) => (
      <Select.Root key={size} items={[{ value: size, label: size }]} defaultValue={size}>
        <Select.Trigger size={size} aria-label={size} style={{ width: "100%" }}>
          <Select.Value />
        </Select.Trigger>
      </Select.Root>
    ))}
    <Select.Root items={[{ value: "disabled", label: "Disabled" }]} defaultValue="disabled" disabled>
      <Select.Trigger aria-label="Disabled" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
    </Select.Root>
    <Select.Root items={[{ value: "invalid", label: "Invalid" }]} defaultValue="invalid">
      <Select.Trigger aria-label="Invalid" aria-invalid style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
    </Select.Root>
  </div>
);

const actions = ["Edit", "Rename", "Duplicate", "Move", "Archive", "Delete"].map((label) => ({ value: label, label }));

export const SelectOpenSpecimen = () => (
  <div style={{ width: 320 }}>
    <Select.Root items={actions} defaultValue="Edit">
      <Select.Trigger aria-label="Action" style={{ width: "100%" }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {actions.slice(0, 5).map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
        <Select.Separator />
        <Select.Item value="Delete" style={{ color: "var(--tomato-a11)" }}>
          Delete
        </Select.Item>
      </Select.Popup>
    </Select.Root>
  </div>
);

export const SpinnerSizesSpecimen = () => (
  <div style={inline}>
    {["12", "20", "24"].map((size) => (
      <Spinner key={size} size={size} />
    ))}
  </div>
);

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23999'/%3E%3C/svg%3E";

export const AvatarSizesSpecimen = () => (
  <div style={inline}>
    {["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((size) => (
      <Avatar.Root key={size} size={size}>
        <Avatar.Image src={photo} alt="Jakub Krehel" />
      </Avatar.Root>
    ))}
    <Avatar.Root size="xl" shape="square">
      <Avatar.Image src={photo} alt="Jakub Krehel" />
    </Avatar.Root>
  </div>
);

export const KbdSizesSpecimen = () => (
  <div style={inline}>
    <Kbd size="md">K</Kbd>
    <Kbd size="md">Backspace</Kbd>
    <Kbd variant="inverted">K</Kbd>
    <Kbd variant="inverted" size="md">
      K
    </Kbd>
  </div>
);

export const SwitchStatesSpecimen = () => (
  <div style={inline}>
    <Switch disabled aria-label="Disabled off" />
    <Switch disabled defaultChecked aria-label="Disabled on" />
  </div>
);

export const CheckboxStatesSpecimen = () => (
  <div style={inline}>
    <Checkbox defaultChecked="indeterminate" aria-label="Indeterminate" />
    <Checkbox disabled aria-label="Disabled" />
    <Checkbox disabled defaultChecked aria-label="Disabled checked" />
    <Checkbox disabled defaultChecked="indeterminate" aria-label="Disabled indeterminate" />
  </div>
);

export const SkeletonShapesSpecimen = () => (
  <div style={{ ...column, width: 728 }}>
    <Skeleton variant="circle" width={40} height={40} />
    <Skeleton variant="block" width="100%" height={32} />
    <Skeleton variant="card" width="100%" height={64} />
  </div>
);

export const TextareaVariantsSpecimen = () => (
  <div style={{ ...column, width: 728 }}>
    <Textarea variant="ghost" placeholder="Ghost" />
    <Textarea size="sm" placeholder="Small" />
    <Textarea size="lg" placeholder="Large" />
    <Textarea size="xl" placeholder="Extra Large" />
    <Textarea placeholder="Disabled" disabled />
    <Textarea placeholder="Invalid" aria-invalid />
  </div>
);

export const TextScaleSpecimen = () => (
  <div style={{ ...column, alignItems: "flex-start" }}>
    {["heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "body-lg", "body-sm"].map((variant) => (
      <Text key={variant} variant={variant}>
        {variant}
      </Text>
    ))}
  </div>
);

export const TextCaptionsSpecimen = () => (
  <div style={{ ...column, alignItems: "flex-start" }}>
    {["caption-lg", "caption-base", "caption-sm", "caption-xs"].map((variant) => (
      <Text key={variant} variant={variant}>
        {variant}
      </Text>
    ))}
  </div>
);

const app = `import { InterfereProvider } from "@interfere/react/provider";

import { Dashboard } from "./dashboard";

export function App() {
  return (
    <InterfereProvider>
      <Dashboard />
    </InterfereProvider>
  );
}`;

export const CodeBlockSpecimen = () => (
  <div style={{ width: 728 }}>
    <CodeBlock.Root language="tsx">
      <CodeBlock.Header>
        <CodeBlock.Title>app.tsx</CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.Copy value={app} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content lineNumbers highlight>
        {app}
      </CodeBlock.Content>
    </CodeBlock.Root>
  </div>
);

function Usage() {
  const manager = Toast.useToastManager();
  return <Button onClick={() => manager.add({ title: "Session limit almost reached", actionProps: { children: "Review usage" } })}>Notify</Button>;
}

export const ToastActionSpecimen = () => (
  <Toast.Provider>
    <Usage />
  </Toast.Provider>
);

export const AccordionSpecimen = () => (
  <div style={{ width: 728 }}>
    <Accordion.Root defaultValue={["accessible"]}>
      <Accordion.Item value="accessible">
        <Accordion.Header>
          <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Use Tab to focus a heading, then Enter or Space to open it.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="styled">
        <Accordion.Header>
          <Accordion.Trigger>Is it styled?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>It comes with default styles.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  </div>
);

export const AlertDialogSpecimen = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger render={<Button>Delete</Button>} />
    <AlertDialog.Popup>
      <div style={{ display: "grid", gap: 16, padding: "12px 16px 16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingInlineEnd: 32 }}>
          <AlertDialog.Title>Delete attachment</AlertDialog.Title>
          <AlertDialog.Description>Permanently remove this attachment from the comment.</AlertDialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <AlertDialog.Close render={<Button variant="tertiary" size="md" />}>Cancel</AlertDialog.Close>
          <AlertDialog.Close render={<Button variant="danger" size="md" />}>Delete attachment</AlertDialog.Close>
        </div>
      </div>
      <AlertDialog.Close
        aria-label="Close"
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 24,
          height: 24,
          padding: 0,
          border: 0,
          borderRadius: 6,
          background: "none",
          color: "inherit",
        }}
      >
        {sized(icons.close, 16)}
      </AlertDialog.Close>
    </AlertDialog.Popup>
  </AlertDialog.Root>
);

export const DrawerRightSpecimen = () => (
  <Drawer.Root>
    <Drawer.Trigger render={<Button>Right</Button>} />
    <Drawer.Popup>
      <div style={{ boxSizing: "border-box", display: "flex", flex: 1, flexDirection: "column", width: "100%", maxWidth: 512, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "20px 20px 0" }}>
          <Drawer.Title>Details</Drawer.Title>
          <p style={{ ...body, color: "var(--color-tertiary-foreground)" }}>Review the details, then close this panel.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", padding: 20 }}>
          <Drawer.Close render={<Button variant="tertiary" size="xl" />}>Close</Drawer.Close>
        </div>
      </div>
    </Drawer.Popup>
  </Drawer.Root>
);

export const OtpFieldInvalidSpecimen = () => (
  <OtpField.Root length={4} aria-label="Verification code" aria-invalid>
    {[0, 1, 2, 3].map((index) => (
      <OtpField.Input key={index} aria-invalid />
    ))}
  </OtpField.Root>
);

export const RadioStatesSpecimen = () => (
  <div style={inline}>
    <RadioGroup.Root defaultValue="on" disabled aria-label="Disabled">
      <RadioGroup.Item value="off" aria-label="Off" />
      <RadioGroup.Item value="on" aria-label="On" />
    </RadioGroup.Root>
    <RadioGroup.Root aria-label="Invalid" aria-invalid>
      <RadioGroup.Item value="invalid" aria-label="Invalid" />
    </RadioGroup.Root>
  </div>
);
