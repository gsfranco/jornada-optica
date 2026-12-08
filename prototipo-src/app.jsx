
const { useState, useEffect, useRef } = React;
const cn = (...a) => a.filter(Boolean).join(" ");

/* ---------------- Ícones (lucide) ---------------- */
function Icon({ name, size = 16, className, strokeWidth = 2, fill }) {
  const def = window.lucide && window.lucide.icons ? window.lucide.icons[name] : null;
  let kids = [];
  if (def) kids = def[0] === "svg" ? def[2] || [] : def;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill || "none"}
      stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className={cn("shrink-0", className)} aria-hidden="true">
      {kids.map((k, i) => React.createElement(k[0], Object.assign({}, k[1], { key: i })))}
    </svg>
  );
}

/* ---------------- Componentes base (espelho da v2) ---------------- */
// src/components/Button + ui/button (default = bg-brand)
function Button({ variant = "default", size = "default", icon, iconRight, loading, className, children, ...rest }) {
  const v = {
    default: "bg-brand text-brand-foreground hover:bg-brand/90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
  }[variant];
  const s = { default: "h-10 px-4 py-2", sm: "h-9 rounded-md px-3", lg: "h-11 rounded-md px-8", icon: "h-10 w-10" }[size];
  return (
    <button type="button" disabled={rest.disabled || loading}
      className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", v, s, className)}
      {...rest}>
      {loading ? <Icon name="LoaderCircle" size={20} className="animate-spin" /> : (<>{icon && <Icon name={icon} size={16} />}{children}{iconRight && <Icon name={iconRight} size={16} />}</>)}
    </button>
  );
}

// src/components/Chip (ui/badge)
function Chip({ variant = "default", tone = "solid", className, children }) {
  const solid = {
    default: "border-transparent bg-gray-300 text-primary", green: "border-transparent bg-green-600 text-white",
    yellow: "border-transparent bg-yellow-500 text-white", red: "border-transparent bg-red-500 text-white",
    blue: "border-transparent bg-blue-400 text-white", orange: "border-transparent bg-orange-400 text-white",
    outline: "border bg-background", brand: "border-transparent bg-brand text-white",
  }[variant];
  const soft = {
    default: "bg-muted text-muted-foreground", green: "bg-green-100 text-green-700", yellow: "bg-yellow-100 text-yellow-800",
    red: "bg-red-100 text-red-700", blue: "bg-blue-100 text-blue-700", orange: "bg-orange-100 text-orange-700", outline: "",
  }[variant];
  return <div className={cn("inline-flex items-center gap-1 rounded-lg border px-2.5 py-0.5 text-xs font-normal", tone === "soft" ? "border-transparent " + soft : solid, className)}>{children}</div>;
}

// src/components/Alert (ui/alert)
function Alert({ variant = "default", title, children }) {
  const icon = { default: "Info", info: "Info", destructive: "CircleX", warning: "TriangleAlert" }[variant];
  const v = {
    default: "bg-background text-foreground", destructive: "border-destructive/50 text-destructive",
    info: "border-blue-500/50 text-blue-500", warning: "border-yellow-500/50 text-yellow-500",
  }[variant];
  return (
    <div role="alert" className={cn("relative w-full rounded-lg border p-4", v)}>
      <span className="absolute left-4 top-4"><Icon name={icon} size={16} /></span>
      <div className="pl-7">
        <h5 className="mb-1 font-medium leading-none tracking-tight">{title}</h5>
        {children && <div className="text-sm leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}

// src/components/Inputs/Input
function Field({ label, error, helper, requiredMark, className, containerClassName, hideLabel, rightElement, ...rest }) {
  const id = useRef("f" + Math.random().toString(36).slice(2)).current;
  return (
    <div className={cn("w-full", containerClassName)}>
      {label && <label htmlFor={id} className={cn("text-sm font-medium leading-none", hideLabel && "sr-only")}>{label}{requiredMark && <span className="text-red-500"> *</span>}</label>}
      <div className="relative">
        <input id={id} data-error={!!error}
          className={cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-primary/10",
            label && !hideLabel ? "mt-1.5" : "", error && "border-red-500 focus-visible:ring-red-500", rightElement && "pr-10", className)}
          {...rest} />
        {rightElement && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{rightElement}</span>}
      </div>
      <div className="min-h-6">
        {error ? <span className="text-[0.625rem] text-red-500">{error}</span> : helper ? <span className="text-[0.625rem] text-primary/50">{helper}</span> : null}
      </div>
    </div>
  );
}

// src/components/Inputs/Select (aparência do trigger shadcn)
function SelectField({ label, value, onChange, options, placeholder, error, className, hideLabel, noMessage }) {
  return (
    <div className={cn("w-full", className)}>
      {label && <label className={cn("text-sm font-medium leading-none", hideLabel && "sr-only")}>{label}</label>}
      <div className={cn("relative", label && !hideLabel && "mt-1.5")}>
        <select value={value} onChange={(e) => onChange(e.target.value)}
          className={cn("h-10 w-full appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2", !value && "text-muted-foreground", error && "border-red-500")}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="ChevronDown" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-50" />
      </div>
      {!noMessage && <div className="min-h-6">{error && <span className="text-[0.625rem] text-red-500">{error}</span>}</div>}
    </div>
  );
}

// src/components/Checkbox (ui/checkbox)
function Checkbox({ checked, onChange, label }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium leading-none">
      <button type="button" role="checkbox" aria-checked={checked} onClick={() => onChange(!checked)}
        className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", checked && "bg-primary text-primary-foreground")}>
        {checked && <Icon name="Check" size={12} strokeWidth={3} />}
      </button>
      <span onClick={() => onChange(!checked)}>{label}</span>
    </label>
  );
}

// ui/switch
function Switch({ checked, onChange, disabled }) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={() => onChange(!checked)}
      className={cn("inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-primary" : "bg-input")}>
      <span className={cn("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform", checked ? "translate-x-5" : "translate-x-0")} />
    </button>
  );
}
// src/components/Inputs/Toggle
function Toggle({ label, checked, onChange, helper }) {
  return (
    <div className="flex w-full items-center gap-4">
      <Switch checked={checked} onChange={onChange} />
      <span className="cursor-pointer text-sm font-medium leading-none" onClick={() => onChange(!checked)}>{label}</span>
      {helper && <span className="text-[0.625rem] text-primary/50">{helper}</span>}
    </div>
  );
}

// ui/skeleton
const Skeleton = ({ className }) => <div className={cn("animate-pulse rounded-md bg-primary/10", className)} />;

// src/components/EmptyState / ErrorState
function EmptyState({ title, subtitle }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <div className="mb-4 h-12 w-12 rounded-full bg-muted p-3"><Icon name="Search" size={24} className="text-muted-foreground" /></div>
      <span className="text-lg">{title}</span>
      {subtitle && <span className="whitespace-pre-line text-foreground/50">{subtitle}</span>}
    </div>
  );
}
function ErrorState({ onRetry }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <div className="mb-4 h-12 w-12 rounded-full bg-muted p-3"><Icon name="CircleAlert" size={24} className="text-destructive" /></div>
      <span className="text-lg">Erro ao carregar</span>
      <span className="whitespace-pre-line text-foreground/50">Ocorreu um erro inesperado. Tente novamente.</span>
      {onRetry && <Button variant="outline" onClick={onRetry} className="mt-2">Tentar novamente</Button>}
    </div>
  );
}

// Seção (padrão payment-methods: rounded-lg border bg-card p-6)
function Section({ title, subtitle, action, children, className }) {
  return (
    <section className={cn("flex flex-col gap-4 rounded-lg border bg-card p-6", className)}>
      {(title || action) && (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-xl font-semibold">{title}</h2>}
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

// Opção selecionável (seleção em brand, como o SectionNav)
function Opt({ selected, onClick, disabled, pill, className, children, title }) {
  return (
    <button type="button" title={title} onClick={disabled ? undefined : onClick} aria-pressed={!!selected}
      className={cn("border text-sm font-medium transition-colors", pill ? "rounded-full px-4 py-2" : "rounded-lg px-4 py-2.5",
        selected ? "border-brand bg-brand/10 text-brand" : "border-border bg-background text-foreground hover:bg-muted",
        disabled && "cursor-not-allowed opacity-50 hover:bg-background", className)}>
      {children}
    </button>
  );
}

// src/components/Dialog/Base (shadcn dialog)
function BaseDialog({ open, title, description, children, actions, size = "lg", hideFooter, onClose }) {
  if (!open) return null;
  const w = { xs: "sm:max-w-md", sm: "sm:max-w-2xl", md: "sm:max-w-3xl", lg: "sm:max-w-5xl" }[size];
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div role="dialog" className={cn("absolute left-1/2 top-1/2 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-background p-0 shadow-lg", w)}>
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"><Icon name="X" size={16} /></button>
        <div className="flex flex-col space-y-1.5 px-6 pt-6 text-left">
          <div className="pr-6">{typeof title === "string" ? <span className="text-2xl font-semibold">{title}</span> : title}</div>
          {description && <div className="text-sm text-muted-foreground">{description}</div>}
        </div>
        <div className="flex max-h-[65vh] flex-col overflow-y-auto">{children}</div>
        {!hideFooter && (
          <div className="flex flex-col-reverse gap-2 border-t bg-card p-6 sm:flex-row sm:justify-between">
            <Button variant="outline" onClick={onClose}>Cancelar</Button>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Menu lateral (menus.ts + nova entrada) ---------------- */
const MENU_TOOLS = [
  { icon: "House", label: "Página inicial", route: "/", kind: "v1", tag: "v1-main-dashboard", view: "views/dashboard/MainDashboard" },
  { icon: "ShoppingCart", label: "Vendas", route: "/sales", kind: "sales" },
  { icon: "Glasses", label: "Jornada Ótica", route: "/optical-journey", kind: "journey", isNew: true },
  { icon: "DollarSign", label: "Caixa", route: "/cash-register", kind: "v1", tag: "v1-cash-register", view: "views/CashRegister" },
  { icon: "Wrench", label: "Ferramenta de vendas", route: "/tools", kind: "v1", tag: "v1-tools", view: "views/SaleTools" },
  { icon: "Users", label: "Clientes", route: "/customers", kind: "v1", tag: "v1-customers", view: "views/dashboard/CustomerDashboard" },
  { icon: "MessageCircle", label: "Notificações", route: "/notifications", kind: "v1", tag: "v1-notifications", view: "views/Notifications" },
  { icon: "ChartColumnBig", label: "Relatórios", route: "/reports", kind: "v1", tag: "v1-reports", view: "views/dashboard/ReportsDashboard" },
  { icon: "ChartPie", label: "Dashboard", route: "/dashboard", kind: "v1", tag: "v1-dashboard", view: "views/ChartsDashboard" },
  { icon: "FileText", label: "Notas Fiscais", route: "/invoices", kind: "v2", children: [{ icon: "Download", label: "Download XML", route: "/invoices/xml-download", kind: "v2" }] },
];
const MENU_GENERAL = [
  { icon: "Bolt", label: "Configurações", route: "/settings", kind: "v1", tag: "v1-general-settings", view: "views/GeneralSettings" },
  { icon: "SquareUserRound", label: "Perfil", route: "/profile", kind: "v1", tag: "v1-user-profile", view: "views/UserProfile" },
  { icon: "Store", label: "Trocar loja", route: "/store-selection", kind: "v2" },
  { icon: "LogOut", label: "Sair", route: "/sign-in", kind: "v2", action: true },
];
const EXTRA_ROUTES = {
  "/customers/customer-new": { label: "Novo cliente", route: "/customers/customer-new", kind: "v1", tag: "v1-customer-new", view: "views/EditCustomer" },
  "/print": { label: "Impressão do pedido", route: "/print/:id", kind: "v1", tag: "v1-print", view: "components/Print/OS" },
};

function Sidebar({ route, go, noPerm }) {
  const [openSub, setOpenSub] = useState(route.startsWith("/invoices"));
  const item = (m, child) => {
    const sel = m.route === "/" ? route === "/" : route === m.route || route.startsWith(m.route + "/");
    const disabled = m.kind === "journey" && noPerm;
    const base = "mb-2 flex w-full items-center gap-4 rounded-md p-2 text-left";
    if (disabled) return (
      <div key={m.label} className={cn(base, "cursor-not-allowed opacity-50")} title="Sem permissão">
        <Icon name={m.icon} size={24} className="min-h-8 min-w-8 pr-2" /><span className="whitespace-nowrap">{m.label}</span>
      </div>
    );
    return (
      <div key={m.label}>
        <div data-selected={sel} className={cn(base, "hover:bg-white hover:text-zinc-900 hover:shadow-md", sel && "bg-white text-zinc-900 shadow-md")}>
          <button type="button" onClick={() => go(m.route)} className="flex min-w-0 flex-1 items-center gap-4">
            <Icon name={m.icon} size={24} className="min-h-8 min-w-8 pr-2" />
            <span className="flex-1 whitespace-nowrap text-left">{m.label}</span>
          </button>
          {m.children && (
            <button type="button" onClick={() => setOpenSub(!openSub)} className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded hover:bg-zinc-200">
              <Icon name="ChevronDown" size={16} className={cn("transition-transform", openSub && "rotate-180")} />
            </button>
          )}
        </div>
        {m.children && openSub && (
          <div className="ml-4 flex flex-col border-l border-muted-foreground/20 pl-2">{m.children.map((c) => item(c, true))}</div>
        )}
      </div>
    );
  };
  return (
    <div className="relative h-screen bg-primary-foreground">
      <div className="flex h-screen w-80 flex-col overflow-y-auto overflow-x-hidden p-4 text-muted-foreground shadow-md">
        <div className="mb-4 h-14 shrink-0 overflow-hidden"><img src="assets/logo-venda-mais-primary.svg" alt="Venda +" className="mx-auto h-14" /></div>
        <div className="my-2 mb-4 shrink-0 truncate border-b pb-4 text-center">Ótica Exemplo · Centro</div>
        <div className="flex min-h-max w-72 flex-1 flex-col justify-between">
          <div className="flex-1">{MENU_TOOLS.map((m) => item(m))}</div>
          <div className="shrink-0">{MENU_GENERAL.map((m) => item(m))}</div>
        </div>
      </div>
    </div>
  );
}

// src/components/SalesSectionNav (SectionNav)
function SalesSectionNav() {
  const items = [
    { label: "Lista de vendas", icon: "ShoppingCart", active: true }, { label: "Devoluções", icon: "Undo2" },
    { label: "Recebimento de Carnês", icon: "BookOpen" }, { label: "Transferências", icon: "ArrowLeftRight" },
  ];
  return (
    <nav className="flex items-center gap-1 overflow-x-auto border-b border-border bg-card px-4 py-2">
      {items.map((i) => (
        <span key={i.label} className={cn("flex min-w-[5rem] shrink-0 flex-col items-center justify-center gap-1 rounded-md px-3 py-2", i.active ? "bg-brand/10 text-brand" : "text-muted-foreground")}>
          <Icon name={i.icon} size={20} /><span className="whitespace-nowrap text-sm font-medium">{i.label}</span>
        </span>
      ))}
    </nav>
  );
}

// Placeholder identificado para telas fora do protótipo
function Placeholder({ item, children }) {
  const isV1 = item.kind === "v1" || item.kind === "sales";
  return (
    <div className="flex flex-col gap-6 p-8">
      <div>
        <span className="text-2xl font-semibold">{item.label}</span>
      </div>
      <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-zinc-300 bg-card px-6 py-12 text-center">
        <Chip variant={isV1 ? "orange" : "blue"} tone="soft">{isV1 ? "Tela exibida pela v1" : "Tela v2 existente"}</Chip>
        <span className="text-lg font-medium">Fora do escopo deste protótipo</span>
        <div className="text-sm text-muted-foreground">
          Rota <code className="rounded bg-muted px-1.5 py-0.5">{item.route}</code>
          {item.tag && <> · tag <code className="rounded bg-muted px-1.5 py-0.5">{item.tag}</code> · view <code className="rounded bg-muted px-1.5 py-0.5">{item.view}</code></>}
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------------- Jornada Ótica ---------------- */
const STEP_ICONS = ["FileText", "ClipboardList", "Glasses", "BookOpen", "Sparkles", "Signature"];
const STEP_LABELS = ["Receita", "Anamnese", "Armação", "Catálogo", "Tratamentos", "Resumo"];
const EMPTY_RX = { esfOD: "", cilOD: "", eixoOD: "", dnpOD: "", esfOE: "", cilOE: "", eixoOE: "", dnpOE: "", adOD: "", adOE: "" };
const EMPTY_PRISMA = { phOD: "", bhOD: "", pvOD: "", bvOD: "", phOE: "", bhOE: "", pvOE: "", bvOE: "" };
const FRAME_MATERIALS = [{ id: "PLASTIC", label: "Plástico" }, { id: "METAL", label: "Metal" }, { id: "OTHER", label: "Outro" }];

class Journey extends React.Component {
  static MATS = [
    { id: "1.50", nome: "Orgânica (CR-39)", desc: "Padrão de mercado, ótica excelente", preco: 0, f: 1.0 },
    { id: "1.53", nome: "Trivex", desc: "Leve e resistente a impacto", preco: 0, f: 0.94 },
    { id: "1.59", nome: "Policarbonato", desc: "Máxima resistência — EPI e crianças", preco: 0, f: 0.87 },
    { id: "1.67", nome: "Alto índice", desc: "Fina, ideal para graus altos", preco: 0, f: 0.73 },
    { id: "1.74", nome: "Altíssimo índice", desc: "A mais fina disponível", preco: 0, f: 0.62 },
  ];
  static CAT = [
    { id: "zsuperb", marca: "Zeiss", nome: "SmartLife Progressive Superb", preco: 2990, incl: ["ar", "blue"], prog: true, benef: ["Campo de visão até 40% mais amplo", "Adaptação rápida ao design dinâmico", "BlueGuard: filtro de luz azul no material", "Antirreflexo DuraVision incluso"] },
    { id: "zlight", marca: "Zeiss", nome: "Light D Progressive", preco: 1990, incl: ["ar"], prog: true, benef: ["Design digital equilibrado", "Antirreflexo incluso", "Boa transição longe/perto"] },
    { id: "vcomfort", marca: "Essilor", nome: "Varilux Comfort Max", preco: 2390, incl: ["ar"], prog: true, benef: ["Nitidez em todas as distâncias", "Zona de visão útil ampliada", "Antirreflexo Crizal incluso"] },
    { id: "vliberty", marca: "Essilor", nome: "Varilux Liberty 3.0", preco: 1390, incl: [], prog: true, benef: ["Custo-benefício Varilux", "Boa visão de longe e perto"] },
    { id: "hoyaid", marca: "Hoya", nome: "iD LifeStyle 4", preco: 2590, incl: ["ar", "blue"], prog: true, benef: ["Design ajustado ao estilo de vida", "Filtro de luz azul incluso", "Antirreflexo Hi-Vision incluso"] },
    { id: "hbalansis", marca: "Hoya", nome: "Balansis", preco: 1590, incl: [], prog: true, benef: ["Menos balanço de imagem", "Boa adaptação para iniciantes"] },
    { id: "zclear", marca: "Zeiss", nome: "ClearView", preco: 890, incl: ["ar"], prog: false, benef: ["Zonas de nitidez até 3× maiores", "Antirreflexo incluso"] },
    { id: "eyezen", marca: "Essilor", nome: "Eyezen Start", preco: 790, incl: ["blue"], prog: false, benef: ["Reduz fadiga visual em telas", "Filtro de luz azul incluso"] },
    { id: "sync", marca: "Hoya", nome: "Sync III", preco: 990, incl: ["ar"], prog: false, benef: ["Alívio para esforço de perto", "Antirreflexo incluso"] },
    { id: "hone", marca: "Hoya", nome: "Vision One", preco: 590, incl: [], prog: false, benef: ["Opção econômica com qualidade Hoya"] },
  ];
  static TREATS = [
    { id: "ar", nome: "Antirreflexo", desc: "Elimina reflexos, melhora estética e visão noturna", preco: 250 },
    { id: "risco", nome: "Antirrisco", desc: "Camada endurecida contra riscos do dia a dia", preco: 120 },
    { id: "blue", nome: "Filtro Luz Azul", desc: "Atenua a luz azul de telas e LEDs", preco: 290 },
    { id: "foto", nome: "Fotossensível", desc: "Escurece automaticamente na luz do sol", preco: 590 },
  ];
  static CORES = [
    { id: null, label: "Sem coloração", swatch: "linear-gradient(135deg,#fff 45%,hsl(240 5.9% 90%) 55%)" },
    { id: "cinza", label: "Cinza", swatch: "#5a5a5f" }, { id: "marrom", label: "Marrom", swatch: "#6b4f3a" }, { id: "verde", label: "Verde G15", swatch: "#3e5c4f" },
  ];
  static ESFMAX = { zsuperb: 12, zlight: 10, vcomfort: 12, vliberty: 6, hoyaid: 12, hbalansis: 6, zclear: 10, eyezen: 6, sync: 8, hone: 4 };
  static CODES = { zsuperb: "#19605", zlight: "#19610", vcomfort: "#19421", vliberty: "#19425", hoyaid: "#19702", hbalansis: "#19708", zclear: "#19612", eyezen: "#19424", sync: "#19710", hone: "#19715" };
  static EXPS = [
    { id: "design", label: "Design da lente", tipo: "Vídeo", src: "uploads/design-da-lente.png", desc: "" },
    { id: "ar", label: "Antirreflexo", tipo: "Vídeo", src: "uploads/antirreflexo.png", desc: "Comparação com e sem antirreflexo: reflexos noturnos, brilho de telas e estética em fotos." },
    { id: "blue", label: "Filtro Luz Azul", tipo: "Imagem", src: "uploads/filtro-luz-azul.jpg", desc: "Simulação do conforto visual com filtro de luz azul em uso prolongado de telas." },
    { id: "foto", label: "Fotossensível", tipo: "Vídeo", vid: "uploads/fotossensivel.mp4", desc: "A lente escurece na luz do sol e clareia em ambientes internos — veja a transição." },
    { id: "risco", label: "Antirrisco", tipo: "Imagem", src: "uploads/antirrisco.png", desc: "Camada endurecida: resistência a riscos no uso diário e na limpeza das lentes." },
    { id: "cor", label: "Coloração", tipo: "Imagem", src: "uploads/coloracao.png", desc: "Prévia da tonalidade aplicada sobre a lente — a cor escolhida é simulada na imagem." },
    { id: "servico", label: "Serviços e montagem", tipo: "Vídeo", vid: "uploads/servicos-e-montagem.mp4", desc: "Como a lente é surfaçada, cortada e montada na armação escolhida." },
  ];
  static LENSDATA = {
    zsuperb: { mat: "1.67", cil: 6, diam: 75 }, zlight: { mat: "1.59", cil: 4, diam: 70 }, vcomfort: { mat: "1.67", cil: 6, diam: 75 },
    vliberty: { mat: "1.50", cil: 2, diam: 65 }, hoyaid: { mat: "1.74", cil: 6, diam: 75 }, hbalansis: { mat: "1.53", cil: 4, diam: 70 },
    zclear: { mat: "1.67", cil: 4, diam: 70 }, eyezen: { mat: "1.50", cil: 2, diam: 65 }, sync: { mat: "1.59", cil: 4, diam: 70 }, hone: { mat: "1.50", cil: 2, diam: 60 },
  };
  static MARIA = {
    nome: "Maria Helena Souza", cpf: "412.318.256-08", desde: "2019", idade: 52, usaOculos: true,
    compras: [{ t: "Progressiva Varilux + Crizal", d: "03/2023", v: "R$ 2.180,00" }, { t: "Solar RB4171", d: "11/2021", v: "R$ 620,00" }],
    oldRx: { esfOD: "-7,50", cilOD: "-1,25", eixoOD: "88", esfOE: "-7,25", cilOE: "-1,00", eixoOE: "92", adOD: "+1,75", adOE: "+1,75" },
    newRx: { esfOD: "-8,00", cilOD: "-1,25", eixoOD: "85", esfOE: "-7,75", cilOE: "-1,00", eixoOE: "92", adOD: "+2,00", adOE: "+1,75", dnpOD: "31", dnpOE: "30,5" },
  };
  static JOSE = {
    nome: "José Souza", cpf: "123.456.789-00", desde: "2025", idade: 48, usaOculos: false, compras: [],
    oldRx: { esfOD: "+1,00", cilOD: "-1,00", eixoOD: "90", esfOE: "+1,00", cilOE: "-1,00", eixoOE: "90", adOD: "+1,00", adOE: "+1,00" },
    sysDate: "05/10/2025", newRx: null,
  };
  static MARCOS = { nome: "Marcos Paulo Andrade", cpf: "089.446.712-31", desde: "2024", usaOculos: false, idade: 29, compras: [], oldRx: null };
  static FAIXAS = [
    { id: "14", label: "Até 14 anos", idade: 12 }, { id: "24", label: "De 15 a 24 anos", idade: 20 }, { id: "34", label: "De 25 a 34 anos", idade: 30 },
    { id: "44", label: "De 35 a 44 anos", idade: 40 }, { id: "45", label: "45 anos ou mais", idade: 55 },
  ];
  static FRAMES = [
    { sku: "RB5154-2000", nome: "Ray-Ban Clubmaster RX5154", tipo: "Metal", mat: "METAL", mha: "51,00", mva: "40,00", ponte: "21,00", dma: "55,00", preco: 720 },
    { sku: "RB7047-5196", nome: "Ray-Ban RX7047", tipo: "Acetato", mat: "PLASTIC", mha: "54,00", mva: "42,00", ponte: "17,00", dma: "58,00", preco: 560 },
    { sku: "OX8046-0256", nome: "Oakley Airdrop OX8046", tipo: "Zilo", mat: "PLASTIC", mha: "57,00", mva: "39,00", ponte: "18,00", dma: "60,00", preco: 640 },
    { sku: "VO5185-W44", nome: "Vogue VO5185", tipo: "Acetato", mat: "PLASTIC", mha: "52,00", mva: "41,00", ponte: "16,00", dma: "56,00", preco: 430 },
    { sku: "EA1041-3094", nome: "Emporio Armani EA1041", tipo: "Metal", mat: "METAL", mha: "55,00", mva: "40,00", ponte: "17,00", dma: "59,00", preco: 690 },
    { sku: "AX3029-8182", nome: "Armani Exchange AX3029", tipo: "Fio de Nylon", mat: "METAL", mha: "54,00", mva: "38,00", ponte: "17,00", dma: "58,00", preco: 480 },
    { sku: "GG0027O-001", nome: "Gucci GG0027O", tipo: "Acetato", mat: "PLASTIC", mha: "50,00", mva: "42,00", ponte: "22,00", dma: "55,00", preco: 1150 },
    { sku: "SIL5541-KIT", nome: "Silhouette TMA Balgrif", tipo: "Balgrif", mat: "OTHER", mha: "53,00", mva: "38,00", ponte: "19,00", dma: "57,00", preco: 1390 },
  ];
  // Faixas: FrameRequest do backend `prescriptions` (vbox 10–80, largestDiameter 25–80, distanceBetweenLenses 5–40; hbox sem faixa no backend)
  static AROS = [
    { k: "mha", label: "MHA", desc: "Medida horizontal do aro", min: 10, max: 100 },
    { k: "mva", label: "MVA", desc: "Medida vertical do aro", min: 10, max: 80 },
    { k: "ponte", label: "Ponte", desc: "Ponte da armação", min: 5, max: 40 },
    { k: "dma", label: "DMA", desc: "Diâmetro maior do aro", min: 25, max: 80 },
  ];
  static RXKIND = { esfOD: "esf", esfOE: "esf", cilOD: "cil", cilOE: "cil", eixoOD: "eixo", eixoOE: "eixo", dnpOD: "dnp", dnpOE: "dnp", adOD: "adicao", adOE: "adicao" };

  constructor(props) {
    super(props);
    this.state = this.initState();
    this.mainRef = React.createRef();
    this.attachSig = this.attachSig.bind(this);
  }
  initState() {
    return {
      step: 1, visited: { 1: true }, q: "", client: null,
      rx: Object.assign({}, EMPTY_RX), prismaOn: false, prisma: Object.assign({}, EMPTY_PRISMA),
      idade: 35, faixa: "44", tipo: "Acetato", frameMat: "PLASTIC", origem: "loja", epi: false,
      aro: { mha: "", mva: "", ponte: "", dma: "" }, sku: "", frame: null,
      material: null, prof: null, profDesc: "", hobbies: [], hobbyDesc: "", tela: null, uso: null,
      marca: "Todas", lente: null, fBusca: "", fEsf: true, fAd: true, showN: 4, exp: "design", expModal: null, idxFilter: null,
      trat: { ar: false, risco: false, blue: false, foto: false }, tratVisited: false,
      cor: null, med: { alturaOD: "", alturaOE: "" },
      tipoLente: "multifocal", capModal: null, capPhase: "preview", medidasCapturadas: false,
      usaOculosAtual: null, lenteAtual: null, lenteTab: "nome", marcacao: null, negOpen: false, corredor: "premium", parcelas: "12",
      aceite: false, assinado: false, sigData: null, finalizado: false, catLoading: false, vidEnded: false,
    };
  }
  componentDidMount() {
    if (this.props.pendingClient) this.pickClient(this.props.pendingClient);
  }
  componentDidUpdate(prev) {
    if (this.props.pendingClient && this.props.pendingClient !== prev.pendingClient) this.pickClient(this.props.pendingClient);
  }
  pickClient(c) {
    this.setState({ client: c, idade: c.idade, faixa: this.faixaFromIdade(c.idade), q: "",
      rx: (c.oldRx && !c.newRx) ? Object.assign({}, EMPTY_RX, c.oldRx) : Object.assign({}, EMPTY_RX) });
    this.props.onClientConsumed && this.props.onClientConsumed();
  }
  faixaFromIdade(n) { return n <= 14 ? "14" : n <= 24 ? "24" : n <= 34 ? "34" : n <= 44 ? "44" : "45"; }
  num(v) { const n = parseFloat(String(v || "").replace(",", ".")); return isNaN(n) ? 0 : n; }
  f2(n) { return n.toFixed(2).replace(".", ","); }

  /* ---- validações: backend `prescriptions` (validations/*ValueRangeValidation, *025Validation) ---- */
  valDec(raw, min, max) {
    const t = String(raw || "").trim();
    if (!t) return "";
    if (!/^\+?\d+(?:[.,]\d{1,2})?$/.test(t)) return "Valor inválido";
    const n = parseFloat(t.replace(",", "."));
    return n < min || n > max ? "Entre " + this.f2(min) + " e " + this.f2(max) : "";
  }
  fmtDec(raw, min, max) {
    const t = String(raw || "").trim();
    if (!t || this.valDec(t, min, max)) return t;
    return this.f2(parseFloat(t.replace(",", ".")));
  }
  valRx(kind, raw) {
    const t = String(raw || "").trim();
    if (!t) return "";
    if (kind === "eixo") { if (!/^\d+$/.test(t)) return "Somente inteiros"; return parseInt(t, 10) > 180 ? "Entre 0 e 180" : ""; }
    if (kind === "dnp") { if (!/^\d+(?:[.,]\d{1,2})?$/.test(t)) return "Valor inválido"; const n = parseFloat(t.replace(",", ".")); return n !== 0 && (n < 18 || n > 45) ? "Entre 18 e 45" : ""; }
    if (!/^[+-]?\d+(?:[.,]\d{1,2})?$/.test(t)) return "Valor inválido";
    const n = parseFloat(t.replace(",", "."));
    if (kind === "esf" && (n < -40 || n > 40)) return "Entre −40,00 e +40,00";
    if (kind === "cil" && (n < -20 || n > 20)) return "Entre −20,00 e +20,00";
    if (kind === "adicao" && n !== 0 && (n < 0.25 || n > 4.5)) return "Entre +0,25 e +4,50";
    if (Math.round(Math.abs(n) * 100) % 25 !== 0) return "Passos de 0,25";
    return "";
  }
  fmtRxVal(kind, raw) {
    const t = String(raw || "").trim();
    if (!t || this.valRx(kind, t)) return t;
    if (kind === "eixo") return String(parseInt(t, 10));
    const n = parseFloat(t.replace(",", "."));
    if (kind === "dnp") return Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
    const sign = n > 0 && (kind === "esf" || kind === "adicao" || kind === "cil") ? "+" : "";
    return sign + this.f2(n);
  }
  // Prisma: Horizontal/VerticalPrismValueRangeValidation (0–30) + *PrismAxisValidation / *PrismValueValidation
  valPrisma(val, base) {
    const t = String(val || "").trim();
    if (t) {
      if (!/^\d+(?:[.,]\d{1,2})?$/.test(t)) return "Valor inválido";
      const n = this.num(t);
      if (n > 30) return "Entre 0 e 30";
      if (n !== 0 && !base) return "Informe a base";
    }
    if (base && (!t || this.num(t) === 0)) return "Informe o valor";
    return "";
  }
  vboxEff() { const s = this.state; return this.num(s.aro.mva) || (s.origem === "loja" && s.frame ? this.num(s.frame.mva) : 0); }
  valAltura(raw) {
    const t = String(raw || "").trim();
    if (!t) return "";
    if (!/^\d+(?:[.,]\d{1,2})?$/.test(t)) return "Valor inválido";
    const n = this.num(t);
    if (n !== 0 && (n < 10 || n > 40)) return "Entre 10 e 40";
    const vb = this.vboxEff();
    if (n !== 0 && vb && n >= vb) return "Deve ser menor que a MVA";
    return "";
  }
  valMvaCross() {
    const a = this.state.aro, mva = this.num(a.mva), mha = this.num(a.mha), dma = this.num(a.dma);
    if (mva && dma && (mva > dma || mva > mha)) return "MVA não pode ser maior que a MHA nem que a DMA";
    return "";
  }

  framePreco() { return this.state.origem === "loja" ? (this.state.frame ? this.state.frame.preco : 480) : 0; }
  fmt(n) { return "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  hasAdicao() { return this.num(this.state.rx.adOD) > 0 || this.num(this.state.rx.adOE) > 0; }
  effEsf(eye) {
    const base = this.num(eye === "OD" ? this.state.rx.esfOD : this.state.rx.esfOE);
    const ad = this.num(eye === "OD" ? this.state.rx.adOD : this.state.rx.adOE);
    if (ad > 0 && this.state.tipoLente === "perto") return base + ad;
    return base;
  }
  esfStr(n) { return (n > 0 ? "+" : "") + this.f2(n); }
  maxAbs() { return Math.max(Math.abs(this.effEsf("OD")), Math.abs(this.effEsf("OE"))); }
  isProg() { return this.hasAdicao() && this.state.tipoLente === "multifocal"; }
  isChild() { return this.state.idade <= 12; }
  recMats() {
    if (this.state.epi) return ["1.59"];
    if (this.isChild()) return ["1.59"];
    const a = this.maxAbs();
    if (a >= 6) return ["1.67", "1.74"];
    if (a >= 3) return ["1.67"];
    return ["1.50"];
  }
  blueNeed() { return this.state.tela === "Muito" || this.state.hobbies.indexOf("Games") >= 0; }
  arBlocked() { return ["Soldador / Metalúrgico", "Cozinha industrial", "Construção civil"].indexOf(this.state.prof) >= 0; }
  recLensIds() {
    const prog = this.isProg(), blue = this.blueNeed(), ma = this.maxAbs();
    const order = prog ? (blue ? ["zsuperb", "hoyaid", "vcomfort", "zlight"] : ["vcomfort", "zsuperb", "hoyaid", "zlight"]) : (blue ? ["eyezen", "sync", "zclear"] : ["zclear", "sync", "eyezen"]);
    const ok = order.filter((id) => Journey.ESFMAX[id] >= ma);
    return ok.length ? ok : [order[0]];
  }
  recLensId() { return this.recLensIds()[0]; }
  lensObj() { return Journey.CAT.find((l) => l.id === this.state.lente) || null; }
  matObj() { return Journey.MATS.find((m) => m.id === this.state.material) || null; }
  corredorAdj() { const c = this.state.corredor; return c === "padrao" ? -300 : c === "compacto" ? -550 : 0; }
  treatSum() {
    const s = this.state, l = this.lensObj();
    let t = 0;
    Journey.TREATS.forEach((tr) => { if (s.trat[tr.id] && !(l && l.incl.indexOf(tr.id) >= 0)) t += tr.preco; });
    if (s.cor) t += 160;
    return t;
  }
  price() {
    const s = this.state, l = this.lensObj(), m = this.matObj();
    const frame = this.framePreco();
    const cat = Journey.CAT.filter((c) => c.prog === this.isProg());
    const lensMin = l ? l.preco + this.corredorAdj() : Math.min.apply(null, cat.map((c) => c.preco));
    const lensMax = l ? l.preco + this.corredorAdj() : Math.max.apply(null, cat.map((c) => c.preco));
    const matMin = m ? m.preco : 0, matMax = m ? m.preco : 780;
    const tSel = this.treatSum(), tMax = s.tratVisited ? 0 : 700;
    const min = frame + lensMin + matMin + tSel, max = frame + lensMax + matMax + tSel + tMax;
    return { min, max, exact: min === max };
  }
  matHighIndex() { return this.num(this.state.material) > 1.59; }
  termItems() {
    const s = this.state, out = [], rec = this.recMats(), l = this.lensObj();
    if (s.material && rec.indexOf(s.material) < 0 && this.num(s.material) < this.num(rec[0])) out.push("Material " + s.material + " abaixo do recomendado (" + rec.join(" / ") + ") — lente mais espessa.");
    if (l && l.id !== this.recLensId()) { const r = Journey.CAT.find((c) => c.id === this.recLensId()); out.push("Design " + l.nome + " no lugar do recomendado (" + r.nome + ")."); }
    if (s.corredor === "compacto") out.push("Corredor compacto — campo de visão intermediária reduzido.");
    if (this.blueNeed() && l && l.incl.indexOf("blue") < 0 && !s.trat.blue) out.push("Filtro de luz azul recusado apesar do alto tempo de tela.");
    if (s.cor && this.matHighIndex()) out.push("Coloração aplicada em material de alto índice, contra indicação do laboratório.");
    return out;
  }
  goStep(n) {
    const s = this.state, patch = { step: n, visited: Object.assign({}, s.visited) };
    patch.visited[n] = true;
    if (n >= 4 && (n === 4 || !s.lente)) {
      const chosenMat = s.material || this.recMats()[0];
      if (!s.material) patch.material = chosenMat;
      if (!s.idxFilter) patch.idxFilter = [chosenMat];
      if (!s.lente) {
        const filt = patch.idxFilter || s.idxFilter || [chosenMat];
        let rec = this.recLensIds().find((id) => filt.indexOf(Journey.LENSDATA[id].mat) >= 0);
        if (!rec) { const fit = Journey.CAT.find((c) => c.prog === this.isProg() && filt.indexOf(Journey.LENSDATA[c.id].mat) >= 0 && Journey.ESFMAX[c.id] >= this.maxAbs()); rec = fit ? fit.id : null; }
        if (rec) patch.lente = rec;
      }
    }
    if (n === 4 && s.step !== 4) { patch.catLoading = true; clearTimeout(this.catT); this.catT = setTimeout(() => this.setState({ catLoading: false }), 700); }
    if (n >= 5) patch.tratVisited = s.tratVisited || n === 5 || s.visited[5] === true;
    if (n === 5 && !s.tratVisited) {
      const nt = Object.assign({}, s.trat);
      if (this.isChild()) nt.risco = true;
      else if (this.blueNeed()) { const l = Journey.CAT.find((c) => c.id === (patch.lente || s.lente || this.recLensId())); if (!l || l.incl.indexOf("blue") < 0) nt.blue = true; }
      patch.trat = nt; patch.tratVisited = true;
    }
    this.setState(patch, () => { const el = this.props.scrollRef && this.props.scrollRef.current; if (el) el.scrollTop = 0; });
  }
  attachSig(el) {
    this.sigEl = el;
    if (el) {
      const ctx = el.getContext("2d");
      ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "hsl(240 10% 3.9%)";
      if (this.state.sigData) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0); img.src = this.state.sigData; }
    }
  }
  sigPos(e) { const r = this.sigEl.getBoundingClientRect(); return { x: (e.clientX - r.left) * (this.sigEl.width / r.width), y: (e.clientY - r.top) * (this.sigEl.height / r.height) }; }

  /* ================= RENDER ================= */
  render() {
    const s = this.state, setP = (p) => this.setState(p);
    const isProg = this.isProg(), maxAbs = this.maxAbs(), recM = this.recMats();
    const lens = this.lensObj(), mat = this.matObj();
    const pr = this.price();
    const nPar = parseInt(s.parcelas, 10) || 12;
    const term = this.termItems(), termNeeded = s.step === 6 && term.length > 0;
    const canFinal = s.assinado && (!termNeeded || s.aceite);
    const frame = this.framePreco();
    const total = frame + (lens ? lens.preco + this.corredorAdj() : 0) + (mat ? mat.preco : 0) + this.treatSum();
    const priceTxt = s.step === 6 ? this.fmt(total) : pr.exact ? this.fmt(pr.min) : this.fmt(pr.min) + " – " + this.fmt(pr.max);
    const parcelaResumo = nPar + "x de " + this.fmt(total / nPar) + " sem juros";

    /* ---- Stepper (src/components/Stepper) ---- */
    const stepper = (
      <div className="flex shrink-0 border-y">
        <div className="nosb flex h-auto w-full overflow-x-auto py-4">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1, cur = n === s.step, done = s.visited[n] && n < s.step;
            const reachable = s.visited[n] || n === s.step + 1;
            const status = cur ? "active" : done ? "success" : "default";
            return (
              <div key={label} className={cn("group flex items-center", i !== 5 && "flex-1")}>
                <button type="button" disabled={!reachable} onClick={() => reachable && this.goStep(n)}
                  className={cn("inline-flex w-28 items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50", cur ? "text-foreground" : "text-muted-foreground")}>
                  <div className="relative flex flex-col items-center justify-center gap-2">
                    <div className={cn("rounded-full p-2.5", status === "default" && "bg-muted text-primary", status === "active" && "bg-brand text-white", status === "success" && "bg-green-500 text-white")}>
                      <Icon name={status === "success" ? "Check" : STEP_ICONS[i]} size={20} />
                    </div>
                    <span className={cn("text-xs capitalize", cur && "font-semibold")}>{label}</span>
                  </div>
                </button>
                {i !== 5 && <span aria-hidden="true" className={cn("mb-6 flex-1 border-t-2", status === "success" && "border-green-500")} />}
              </div>
            );
          })}
        </div>
      </div>
    );

    const StepHead = ({ title, sub, right }) => (
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
        </div>
        {right}
      </div>
    );
    const IaButton = ({ onClick, children }) => (
      <Button variant="outline" onClick={onClick} className="border-brand text-brand hover:bg-brand/10 hover:text-brand">
        <Icon name="Camera" size={16} />{children}<Chip variant="brand" className="px-2 text-[0.65rem] font-semibold">IA</Chip>
      </Button>
    );

    return (
      <div className="flex min-h-full flex-col" style={{}}>
        <div className="flex flex-1 flex-col gap-6 p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="block text-2xl font-semibold">Jornada Ótica</span>
            </div>
            {s.client && (
              <div className="flex items-center gap-2 rounded-full border bg-card py-1.5 pl-1.5 pr-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-semibold text-white">{s.client.nome.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span>
                <span className="text-sm font-medium">{s.client.nome}</span>
              </div>
            )}
          </div>
          {stepper}
          {s.step === 1 && this.renderStep1(IaButton, StepHead)}
          {s.step === 2 && this.renderStep2(StepHead)}
          {s.step === 3 && this.renderStep3(IaButton, StepHead)}
          {s.step === 4 && this.renderStep4(StepHead, nPar)}
          {s.step === 5 && this.renderStep5(StepHead)}
          {s.step === 6 && this.renderStep6(StepHead, { total, parcelaResumo, term, termNeeded })}
        </div>

        {/* Rodapé fixo (padrão store-transfers/new) */}
        <footer className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-4 border-t bg-primary-foreground px-8 py-4">
          <div>
            <span className="block text-xs text-foreground/50">{s.step === 6 ? "Total do pedido" : pr.exact ? "Total" : "Estimativa — a faixa estreita a cada escolha"}</span>
            <span className="tabular text-xl font-semibold text-brand">{priceTxt}</span>
            <span className="block text-xs text-foreground/50">{s.step === 6 ? parcelaResumo : s.origem === "uso" ? "sem armação da loja" : "inclui armação da loja"}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" icon="ArrowLeft" disabled={s.step === 1} onClick={() => this.goStep(Math.max(1, s.step - 1))}>Voltar</Button>
            {s.step < 6
              ? <Button iconRight="ArrowRight" onClick={() => this.goStep(s.step + 1)}>Avançar</Button>
              : <Button icon="Check" disabled={!canFinal} onClick={() => canFinal && setP({ finalizado: true })}>Gerar venda</Button>}
          </div>
        </footer>

        {this.renderCaptureDialog()}
        {this.renderExpDialog()}
        <BaseDialog open={s.finalizado} size="xs" hideFooter onClose={() => this.setState(this.initState())}
          title={<span className="flex items-center gap-3 text-2xl font-semibold"><Icon name="CircleCheckBig" size={28} className="text-green-500" />Venda registrada!</span>}
          description={<>Pedido de <strong>{s.client ? s.client.nome : "Venda consumidor"}</strong> enviado ao laboratório.</>}>
          <div className="flex flex-col gap-1 px-6 py-6">
            <span className="tabular text-2xl font-semibold text-brand">{this.fmt(total)}</span>
            <span className="text-sm text-muted-foreground">{parcelaResumo}</span>
          </div>
          <div className="flex justify-end gap-2 border-t bg-card p-6">
            <Button variant="outline" icon="Printer" onClick={() => this.props.go("/print")}>Imprimir pedido</Button>
            <Button onClick={() => this.setState(this.initState())}>Nova venda</Button>
          </div>
        </BaseDialog>
      </div>
    );
  }

  /* ---------- Etapa 1: Receita ---------- */
  renderStep1(IaButton, StepHead) {
    const s = this.state, setP = (p) => this.setState(p);
    const clients = [Journey.MARIA, Journey.JOSE, Journey.MARCOS];
    const qd = s.q.replace(/\D/g, "");
    const results = qd.length >= 3 ? clients.filter((c) => c.cpf.replace(/\D/g, "").indexOf(qd) === 0) : [];
    const cpfNotFound = qd.length === 11 && results.length === 0;
    const rxE = {}, rxH = {}, rxB = {};
    Object.keys(s.rx).forEach((k) => {
      const kind = Journey.RXKIND[k];
      rxH[k] = (e) => setP({ rx: Object.assign({}, s.rx, { [k]: e.target.value }) });
      rxB[k] = () => this.setState((st) => ({ rx: Object.assign({}, st.rx, { [k]: this.fmtRxVal(kind, st.rx[k]) }) }));
      rxE[k] = this.valRx(kind, s.rx[k]);
    });
    // alerta de eixo
    let axisMsg = "";
    if (s.client && s.client.oldRx) {
      const dOD = Math.abs(this.num(s.rx.eixoOD) - this.num(s.client.oldRx.eixoOD)), dOE = Math.abs(this.num(s.rx.eixoOE) - this.num(s.client.oldRx.eixoOE));
      if (s.rx.eixoOD !== "" && dOD > 1) axisMsg = "O eixo OD difere " + dOD + "° da última receita (" + s.client.oldRx.eixoOD + "° → " + s.rx.eixoOD + "°).";
      else if (s.rx.eixoOE !== "" && dOE > 1) axisMsg = "O eixo OE difere " + dOE + "° da última receita (" + s.client.oldRx.eixoOE + "° → " + s.rx.eixoOE + "°).";
    }
    // alerta de adição
    let adAlertMsg = "";
    {
      const hasOD = s.rx.adOD !== "" && !rxE.adOD, hasOE = s.rx.adOE !== "" && !rxE.adOE;
      const nOD = this.num(s.rx.adOD), nOE = this.num(s.rx.adOE);
      const anyAdd = (hasOD && nOD > 0) || (hasOE && nOE > 0);
      const issues = [];
      const faixaObj = Journey.FAIXAS.find((f) => f.id === s.faixa);
      const faixaLabel = faixaObj ? faixaObj.label.toLowerCase().replace(/^de\s+/, "") : "";
      const maxEsperado = { "14": 0, "24": 0, "34": 0, "44": 1.5, "45": 3.0 }[s.faixa];
      if (anyAdd && (s.faixa === "14" || s.faixa === "24" || s.faixa === "34")) issues.push("Adição não é usual antes dos ~40 anos — a presbiopia costuma exigir correção de perto só a partir dessa idade.");
      else { const over = Math.max(hasOD ? nOD : 0, hasOE ? nOE : 0); if (maxEsperado != null && over > maxEsperado) issues.push("Adição de +" + this.f2(over) + " está acima do usual para a faixa de " + faixaLabel + "."); }
      if (hasOD && hasOE && Math.abs(nOD - nOE) >= 0.25) issues.push("A adição está diferente entre os olhos (OD " + s.rx.adOD + " · OE " + s.rx.adOE + ") — costuma ser simétrica; assimetria ocorre em anisometropia, cirurgia/trauma prévio ou monovisão.");
      adAlertMsg = issues.join(" ");
    }
    const rxBase = (s.client && s.client.oldRx && !s.client.newRx) ? s.client.oldRx : null;
    const ref = (k) => {
      const bv = rxBase ? rxBase[k] : null;
      if (bv == null) return null;
      const kind = Journey.RXKIND[k], cur = s.rx[k];
      const diff = cur !== "" && (kind === "eixo" ? parseInt(cur || 0, 10) !== parseInt(bv || 0, 10) : Math.round(this.num(cur) * 100) !== Math.round(this.num(bv) * 100));
      return <span className={cn("-mt-5 block pl-0.5 text-[0.66rem] leading-tight", diff ? "font-semibold text-orange-600" : "text-muted-foreground/80")}>Última receita: {bv}{diff ? " · alterado" : ""}</span>;
    };
    let rxOldMsg = "";
    if (s.client && s.client.oldRx && s.client.sysDate && !s.client.newRx) {
      const dp = s.client.sysDate.split("/");
      const d0 = new Date(+dp[2], +dp[1] - 1, +dp[0]), now = new Date();
      const months = (now.getFullYear() - d0.getFullYear()) * 12 + (now.getMonth() - d0.getMonth()) - (now.getDate() < d0.getDate() ? 1 : 0);
      if (months >= 6) rxOldMsg = "A receita encontrada no sistema é de " + s.client.sysDate + " (há mais de 6 meses).";
    }
    const setQ = (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 11); let f = d; if (d.length > 9) f = d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6, 9) + "-" + d.slice(9); else if (d.length > 6) f = d.slice(0, 3) + "." + d.slice(3, 6) + "." + d.slice(6); else if (d.length > 3) f = d.slice(0, 3) + "." + d.slice(3); setP({ q: f }); };
    const cpfHelper = qd.length === 0 ? "Digite o CPF para buscar na base — deixe em branco para venda consumidor" : qd.length < 11 ? "Continue digitando o CPF (" + qd.length + "/11 dígitos)" : results.length ? "Cliente encontrado na base" : "";
    const temAd = this.hasAdicao();
    const rxCell = (k, ph) => (<div className="flex flex-col"><Field hideLabel label={k} placeholder={ph} value={s.rx[k]} onChange={rxH[k]} onBlur={rxB[k]} error={rxE[k]} />{!rxE[k] && ref(k)}</div>);
    const pz = s.prisma, pH = (k) => (e) => setP({ prisma: Object.assign({}, pz, { [k]: e.target.value }) });
    const pB = (k) => (v) => setP({ prisma: Object.assign({}, pz, { [k]: v }) });

    return (
      <div className="flex flex-col gap-6">
        <StepHead title="Início e dados da receita" sub="Busque o cliente (opcional) e informe a receita do exame." />
        <Section title="Cliente">
          <div className="flex flex-wrap items-start gap-10">
            {!s.client && (
              <div className="flex min-w-[280px] max-w-[520px] flex-1 flex-col gap-3">
                <div className="relative">
                  <Field label="CPF do cliente" placeholder="000.000.000-00" value={s.q} onChange={setQ} helper={cpfHelper} rightElement={<Icon name="Search" size={16} />} />
                  {results.length > 0 && (
                    <div className="absolute left-0 right-0 top-[68px] z-20 overflow-hidden rounded-md border bg-popover shadow-md">
                      {results.map((c) => (
                        <button key={c.cpf} type="button" onClick={() => this.pickClient(c)} className="flex w-full flex-col gap-0.5 px-4 py-3 text-left hover:bg-accent">
                          <span className="text-sm font-medium">{c.nome}</span>
                          <span className="text-xs text-muted-foreground">CPF {c.cpf} · cliente desde {c.desde}{c.usaOculos ? " · usa óculos" : ""}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {cpfNotFound && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/50 p-4">
                    <span className="text-sm font-medium">CPF não encontrado na base.</span>
                    <Button icon="Plus" onClick={() => this.props.goNewCustomer(s.q)}>Cadastrar cliente</Button>
                  </div>
                )}
              </div>
            )}
            <div className="flex min-w-[260px] flex-1 flex-col gap-2.5">
              <span className="text-sm font-semibold">Faixa etária</span>
              <div className="flex flex-wrap gap-2">
                {Journey.FAIXAS.map((f) => <Opt key={f.id} selected={s.faixa === f.id} onClick={() => setP({ faixa: f.id, idade: f.idade })}>{f.label}</Opt>)}
              </div>
            </div>
          </div>
          {s.client && (
            <div className="grid gap-4 border-t pt-5 md:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{s.client.nome}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Remover cliente" onClick={() => setP({ client: null, idade: 35, faixa: "44", rx: Object.assign({}, EMPTY_RX) })}><Icon name="X" size={16} /></Button>
                </div>
                <span className="text-xs text-muted-foreground">CPF {s.client.cpf} · cliente desde {s.client.desde}</span>
                <div className="flex flex-wrap gap-2">
                  {s.client.usaOculos && <Chip variant="blue" tone="soft">Usa óculos</Chip>}
                  <Chip tone="soft">{s.client.compras.length ? s.client.compras.length + (s.client.compras.length === 1 ? " compra" : " compras") : "Novo cadastro"}</Chip>
                </div>
                {s.client.compras.length > 0 ? (
                  <>
                    <span className="mt-1.5 text-sm font-semibold">Histórico de compras</span>
                    {s.client.compras.map((c) => (
                      <div key={c.t} className="flex justify-between gap-3 border-t pt-2 text-sm"><span>{c.t}<span className="text-muted-foreground"> · {c.d}</span></span><span className="tabular">{c.v}</span></div>
                    ))}
                  </>
                ) : <span className="mt-1.5 text-sm text-muted-foreground">Sem compras anteriores.</span>}
              </div>
              <div className="flex flex-col gap-2.5 rounded-lg border p-4">
                <span className="text-sm font-semibold">Receitas no cadastro</span>
                {s.client.newRx && (
                  <>
                    <span className="text-sm text-muted-foreground">Última receita (03/2023): OD −7,50 −1,25 88° · OE −7,25 −1,00 92° · Ad +1,75</span>
                    <span className="text-sm text-muted-foreground">Exame de hoje (16/07/2026): OD −8,00 −1,25 85° · OE −7,75 −1,00 92° · Ad +2,00</span>
                    <div className="mt-auto flex flex-wrap gap-2.5">
                      <Button size="sm" onClick={() => setP({ rx: Object.assign({}, EMPTY_RX, Journey.MARIA.newRx) })}>Usar exame de hoje</Button>
                      <Button size="sm" variant="outline" onClick={() => setP({ rx: Object.assign({}, EMPTY_RX, Journey.MARIA.oldRx, { dnpOD: "31", dnpOE: "30,5" }) })}>Carregar última receita</Button>
                    </div>
                  </>
                )}
                {rxBase && s.client.sysDate && (
                  <>
                    <span className="text-sm text-muted-foreground">Receita encontrada no sistema ({s.client.sysDate}): OD {rxBase.esfOD} {rxBase.cilOD} {rxBase.eixoOD}° · OE {rxBase.esfOE} {rxBase.cilOE} {rxBase.eixoOE}° · Ad {rxBase.adOD}</span>
                    <span className="text-xs text-muted-foreground">Os valores já estão preenchidos abaixo como referência. Edite conforme a nova receita — apenas os campos alterados serão destacados.</span>
                  </>
                )}
                {!s.client.oldRx && <span className="text-sm text-muted-foreground">Nenhuma receita no cadastro — informe a receita do exame abaixo.</span>}
              </div>
            </div>
          )}
        </Section>

        {rxOldMsg && <Alert variant="warning" title="Receita do sistema desatualizada">{rxOldMsg} Considere a data — se não houver uma receita nova em mãos, as dioptrias podem estar desatualizadas.</Alert>}
        {s.client && s.client.usaOculos && <Alert variant="info" title="Cliente já usa óculos">Sugerimos conferir a dioptria do óculos atual no lensômetro antes de confirmar a receita.</Alert>}

        <Section title="Receita" action={<IaButton onClick={() => setP({ capModal: "receita", capPhase: "preview" })}>Captura da Receita</IaButton>}>
          <div className="grid grid-cols-[40px_repeat(4,minmax(110px,1fr))] items-start gap-x-6 gap-y-1">
            <div />
            {["Esférico", "Cilíndrico", "Eixo", "Adição"].map((h) => <span key={h} className="pb-1.5 text-xs font-semibold text-muted-foreground">{h}</span>)}
            <span className="pt-2.5 text-sm font-semibold">OD</span>
            {rxCell("esfOD", "0,00")}{rxCell("cilOD", "0,00")}{rxCell("eixoOD", "0")}{rxCell("adOD", "+0,00")}
            <span className="pt-2.5 text-sm font-semibold">OE</span>
            {rxCell("esfOE", "0,00")}{rxCell("cilOE", "0,00")}{rxCell("eixoOE", "0")}{rxCell("adOE", "+0,00")}
          </div>
          <span className="text-xs text-muted-foreground">Esférico −40,00 a +40,00 e cilíndrico −20,00 a +20,00 em passos de 0,25 · eixo inteiro de 0 a 180° · adição +0,25 a +4,50 por olho (preencha para progressivas)</span>

          <div className="flex flex-col gap-4 border-t pt-4">
            <Toggle label="Receita com prisma" checked={s.prismaOn} onChange={(v) => setP(v ? { prismaOn: true } : { prismaOn: false, prisma: Object.assign({}, EMPTY_PRISMA) })} />
            {s.prismaOn && (
              <div className="grid grid-cols-[40px_repeat(4,minmax(110px,1fr))] items-start gap-x-6 gap-y-1">
                <div />
                {["Prisma horizontal (Δ)", "Base horizontal", "Prisma vertical (Δ)", "Base vertical"].map((h) => <span key={h} className="pb-1.5 text-xs font-semibold text-muted-foreground">{h}</span>)}
                {["OD", "OE"].map((e) => (
                  <React.Fragment key={e}>
                    <span className="pt-2.5 text-sm font-semibold">{e}</span>
                    <Field hideLabel label={"ph" + e} placeholder="0,00" value={pz["ph" + e]} onChange={pH("ph" + e)} error={this.valPrisma(pz["ph" + e], pz["bh" + e])} />
                    <SelectField hideLabel label={"bh" + e} value={pz["bh" + e]} onChange={pB("bh" + e)} placeholder="Selecione" options={[{ value: "NASAL", label: "Nasal" }, { value: "TEMPORAL", label: "Temporal" }]} />
                    <Field hideLabel label={"pv" + e} placeholder="0,00" value={pz["pv" + e]} onChange={pH("pv" + e)} error={this.valPrisma(pz["pv" + e], pz["bv" + e])} />
                    <SelectField hideLabel label={"bv" + e} value={pz["bv" + e]} onChange={pB("bv" + e)} placeholder="Selecione" options={[{ value: "UP", label: "Superior" }, { value: "DOWN", label: "Inferior" }]} />
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {axisMsg && <Alert variant="warning" title="Divergência de eixo em relação à última receita">{axisMsg} Recomendamos conferir no lensômetro antes de enviar ao laboratório.</Alert>}
          {adAlertMsg && <Alert variant="warning" title="Confira a adição informada">{adAlertMsg} Valide com o paciente se os valores estão corretos ou solicite novo exame médico para aferir a receita.</Alert>}
          {temAd && (
            <div className="flex flex-col gap-2.5 border-t pt-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-sm font-semibold">Tipo de lente</span>
                <span className="text-xs text-muted-foreground">A receita tem adição — escolha qual tipo de lente deseja</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[{ id: "multifocal", label: "Multifocal", sub: "progressiva — usa a adição" }, { id: "perto", label: "Visão simples · perto", sub: "esférico + adição" }, { id: "longe", label: "Visão simples · longe", sub: "desconsidera a adição" }].map((o) => (
                  <Opt key={o.id} selected={s.tipoLente === o.id} onClick={() => setP({ tipoLente: o.id })} className="flex min-w-[180px] flex-col items-start gap-0.5 text-left">
                    <span className="font-semibold">{o.label}</span><span className="text-xs font-normal opacity-75">{o.sub}</span>
                  </Opt>
                ))}
              </div>
            </div>
          )}
        </Section>
      </div>
    );
  }

  /* ---------- Etapa 2: Anamnese ---------- */
  renderStep2(StepHead) {
    const s = this.state, setP = (p) => this.setState(p);
    const profList = [
      { l: "Escritório / TI", t: "Muito tempo em frente a telas" }, { l: "Motorista", t: "Direção diurna e noturna — sol e reflexos" },
      { l: "Agricultor / Rural", t: "Exposição prolongada ao sol e poeira" }, { l: "Construção civil", t: "EPI e partículas — calor danifica o antirreflexo" },
      { l: "Soldador / Metalúrgico", t: "Alta temperatura — antirreflexo contraindicado" }, { l: "Cozinha industrial", t: "Calor e vapor — antirreflexo contraindicado" },
      { l: "Saúde / Enfermagem", t: "Movimentação intensa e higienização frequente" }, { l: "Professor(a)", t: "Alterna quadro, telas e leitura" },
      { l: "Educação física / Esportes", t: "Muita movimentação corporal — exige resistência a impacto" }, { l: "Aposentado(a)", t: "Uso variado no dia a dia" },
      { l: "Outra", t: "Descreva como usa os óculos no trabalho" },
    ];
    const hobbyList = [
      { l: "Leitura", t: "Visão de perto por longos períodos" }, { l: "Games", t: "Telas por longos períodos — filtro de luz azul" },
      { l: "Esportes ao ar livre", t: "Sol e impacto — fotossensível e material resistente" }, { l: "Ciclismo", t: "Vento, impacto e sol" },
      { l: "Pesca", t: "Reflexo da água e sol intenso" }, { l: "Corrida / Caminhada", t: "Movimento e suor — armação estável" },
      { l: "Natação / Praia", t: "Sol intenso e ambiente externo" }, { l: "Artesanato / Manuais", t: "Detalhes de perto por longos períodos" },
      { l: "Jardinagem", t: "Atividade externa — sol e poeira" }, { l: "Viagens / Fotografia", t: "Ambientes variados, interno e externo" },
      { l: "Outro", t: "Descreva o uso dos óculos no lazer" },
    ];
    const mercado = [
      { marca: "Essilor", itens: ["Varilux Comfort", "Varilux Physio", "Varilux X Series", "Orma", "Eyezen Boost", "Stylis", "Essilor Interview"] },
      { marca: "Zeiss", itens: ["Zeiss Progressive GT2", "Zeiss SmartLife Plus", "Zeiss SmartLife Individual 3", "Zeiss Single Vision AS", "Zeiss Single Vision Superb", "Zeiss Single Vision Individual", "Zeiss Officelens Plus", "Zeiss Officelens Superb", "Zeiss Officelens Individual"] },
      { marca: "Hoya", itens: ["Hoyalux Daynamic", "Hoyalux iD LifeStyle 3", "Hoyalux iD MyStyle V+", "Hilux ThinHard", "Nulux Miolight", "Nulux Identity V+", "Hoya Workstyle V+", "Hoya Desktop Premium"] },
      { marca: "Rodenstock", itens: ["Impression FreeSign 3", "Multigressiv MyView 2", "Impression 2", "Clássico Mono", "Multigressiv Mono 2", "Impression Mono 2", "Multigressiv Ergo", "Impression Ergo FS"] },
    ];
    const Lbl = ({ children }) => <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{children}</span>;
    return (
      <div className="flex flex-col gap-6">
        <StepHead title="Anamnese rápida" sub="Algumas perguntas rápidas para recomendar a lente certa. Toque para selecionar." />
        <Section title="O cliente já é usuário de óculos?">
          <div className="flex flex-wrap gap-2.5">
            <Opt selected={s.usaOculosAtual === "sim"} onClick={() => setP({ usaOculosAtual: "sim" })} className="min-w-[120px] py-3 font-semibold">Sim</Opt>
            <Opt selected={s.usaOculosAtual === "nao"} onClick={() => setP({ usaOculosAtual: "nao", lenteAtual: null, marcacao: null })} className="min-w-[120px] py-3 font-semibold">Não</Opt>
          </div>
          {s.usaOculosAtual === "sim" && (
            <div className="flex flex-col gap-3.5 border-t pt-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-sm font-semibold">Qual lente ele utiliza atualmente?</span>
                <span className="text-xs text-muted-foreground">principais marcas do mercado óptico</span>
              </div>
              {/* src/components/Tabs (ui/tabs) */}
              <div className="inline-flex h-10 items-center justify-center self-start rounded-md bg-muted p-1 text-muted-foreground">
                {[{ v: "nome", l: "Por nome" }, { v: "marcacao", l: "Por marcação" }].map((t) => (
                  <button key={t.v} type="button" onClick={() => setP({ lenteTab: t.v })}
                    className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all", s.lenteTab === t.v && "bg-background text-foreground shadow-sm")}>{t.l}</button>
                ))}
              </div>
              {s.lenteTab === "nome" && (
                <>
                  {mercado.map((g) => (
                    <div key={g.marca} className="flex flex-col gap-2">
                      <Lbl>{g.marca}</Lbl>
                      <div className="flex flex-wrap gap-2">
                        {g.itens.map((it) => { const id = g.marca + " · " + it; return <Opt pill key={id} selected={s.lenteAtual === id} onClick={() => setP({ lenteAtual: id })}>{it}</Opt>; })}
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-col gap-2">
                    <Lbl>Outros</Lbl>
                    <div className="flex flex-wrap gap-2">
                      <Opt pill selected={s.lenteAtual === "__outras"} onClick={() => setP({ lenteAtual: "__outras" })}>Outras marcas</Opt>
                      <Opt pill selected={s.lenteAtual === "__naosei"} onClick={() => setP({ lenteAtual: "__naosei" })}>Não sei informar</Opt>
                    </div>
                  </div>
                </>
              )}
              {s.lenteTab === "marcacao" && this.renderMarcacoes(Lbl)}
            </div>
          )}
        </Section>
        <Section title="Profissão">
          <div className="flex flex-wrap gap-2.5">
            {profList.map((p) => <Opt pill key={p.l} title={p.t} selected={s.prof === p.l} onClick={() => setP({ prof: p.l })}>{p.l}</Opt>)}
          </div>
          {s.prof === "Outra" && <Field containerClassName="max-w-[520px]" label="Como o cliente usa os óculos no trabalho?" placeholder="Ex.: uso interno, uso externo, não usa óculos para trabalhar" value={s.profDesc} onChange={(e) => setP({ profDesc: e.target.value })} />}
          <span className="mt-2 text-sm font-semibold">Hobbies <span className="font-normal text-muted-foreground">(múltipla escolha)</span></span>
          <div className="flex flex-wrap gap-2.5">
            {hobbyList.map((h) => { const on = s.hobbies.indexOf(h.l) >= 0; return <Opt pill key={h.l} title={h.t} selected={on} onClick={() => setP({ hobbies: on ? s.hobbies.filter((x) => x !== h.l) : s.hobbies.concat([h.l]) })}>{h.l}</Opt>; })}
          </div>
          {s.hobbies.indexOf("Outro") >= 0 && <Field containerClassName="max-w-[520px]" label="Como o cliente usa os óculos no lazer?" placeholder="Ex.: uso interno, uso externo, atividades noturnas" value={s.hobbyDesc} onChange={(e) => setP({ hobbyDesc: e.target.value })} />}
        </Section>
        <Section title="Tempo de tela por dia">
          <div className="flex flex-wrap gap-2.5">
            {[{ l: "Pouco", sub: "até 2h" }, { l: "Médio", sub: "2–6h" }, { l: "Muito", sub: "6h ou mais" }].map((t) => (
              <Opt key={t.l} selected={s.tela === t.l} onClick={() => setP({ tela: t.l })} className="flex min-w-[130px] flex-col items-center gap-0.5 py-3">
                <span>{t.l}</span><span className="text-xs font-normal opacity-70">{t.sub}</span>
              </Opt>
            ))}
          </div>
        </Section>
        {this.isProg() && (
          <Section title={<span className="flex items-center gap-2.5">Uso principal dos óculos <Chip variant="blue" tone="soft">Lente progressiva</Chip></span>} subtitle="Define o corredor visual da progressiva.">
            <div className="flex flex-wrap gap-2.5">
              {["Mais para longe", "Equilibrado", "Mais para perto"].map((u) => <Opt key={u} selected={s.uso === u} onClick={() => setP({ uso: u })} className="min-w-[150px] py-3">{u}</Opt>)}
            </div>
          </Section>
        )}
      </div>
    );
  }

  /* Marcações gravadas nas lentes — tabela aprovada (fontes: ABDO "Hidden Markings on Engraved Lenses" (Zeiss), zeiss.com, Rodenstock "Functional Engravings", Essilor "Design and Material Engraving Symbols Guide"). Hoya fora por enquanto. */
  static MARCACOES = [
    { marca: "Zeiss", itens: [
      { id: "z-z", code: "Z", desc: "Gravação da marca Zeiss", cand: ["Zeiss Progressive GT2", "Zeiss SmartLife Plus", "Zeiss SmartLife Individual 3", "Zeiss Single Vision AS", "Zeiss Single Vision Superb", "Zeiss Single Vision Individual", "Zeiss Officelens Plus", "Zeiss Officelens Superb", "Zeiss Officelens Individual"] },
      { id: "z-spl", code: "SPL + índice", ex: "Ex.: SPL67", desc: "SmartLife Progressive Plus", cand: ["Zeiss SmartLife Plus"] },
      { id: "z-sin", code: "SIN + índice", ex: "Ex.: SIN67", desc: "SmartLife Progressive Individual", cand: ["Zeiss SmartLife Individual 3"] },
      { id: "z-vs", code: "VS + índice", ex: "Ex.: VS67", desc: "Single Vision Superb", cand: ["Zeiss Single Vision Superb"] },
      { id: "z-vi", code: "VI + índice", ex: "Ex.: VI67", desc: "Single Vision Individual", cand: ["Zeiss Single Vision Individual"] },
      { id: "z-as", code: "AS + índice", ex: "Ex.: AS67", desc: "Single Vision Aspheric", cand: ["Zeiss Single Vision AS"] },
      { id: "z-op", code: "OP + índice", ex: "Ex.: OP67", desc: "Officelens Plus", cand: ["Zeiss Officelens Plus"] },
      { id: "z-os", code: "OS + índice", ex: "Ex.: OS67", desc: "Officelens Superb", cand: ["Zeiss Officelens Superb"] },
      { id: "z-oi", code: "OI + índice", ex: "Ex.: OI67", desc: "Officelens Individual", cand: ["Zeiss Officelens Individual"] },
    ] },
    { marca: "Essilor", itens: [
      { id: "e-comfort", code: "Símbolo do design Varilux", desc: "Gravado no lado nasal · Varilux Comfort", cand: ["Varilux Comfort"], img: true },
      { id: "e-physio", code: "Símbolo do design Varilux", desc: "Gravado no lado nasal · Varilux Physio", cand: ["Varilux Physio"], img: true },
      { id: "e-x", code: "Símbolo do design Varilux", desc: "Gravado no lado nasal · Varilux X Series", cand: ["Varilux X Series"], img: true },
    ] },
    { marca: "Rodenstock", itens: [
      { id: "r-inf", code: "∞", desc: "Na face interna, 4 mm acima do ponto de referência do prisma", cand: ["Impression FreeSign 3"] },
      { id: "r-lmx", code: "L, M ou X", glyph: "L · M · X", desc: "Conforme a variante do design", cand: ["Multigressiv MyView 2"] },
      { id: "r-mono", code: "−", desc: "Sinal de menos antes da gravação nasal", cand: ["Impression Mono 2"] },
    ] },
  ];
  renderMarcacoes(Lbl) {
    const s = this.state, setP = (p) => this.setState(p);
    const all = [].concat(...Journey.MARCACOES.map((g) => g.itens.map((m) => Object.assign({ marca: g.marca }, m))));
    const sel = all.find((m) => m.id === s.marcacao);
    const pick = (m) => {
      const ids = m.cand.map((c) => m.marca + " · " + c);
      setP({ marcacao: m.id, lenteAtual: ids.length === 1 ? ids[0] : (ids.indexOf(s.lenteAtual) >= 0 ? s.lenteAtual : null) });
    };
    return (
      <div className="flex flex-col gap-4">
        {Journey.MARCACOES.map((g) => (
          <div key={g.marca} className="flex flex-col gap-2">
            <Lbl>{g.marca}</Lbl>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-2.5">
              {g.itens.map((m) => {
                const on = s.marcacao === m.id;
                return (
                  <button key={m.id} type="button" onClick={() => pick(Object.assign({ marca: g.marca }, m))} aria-pressed={on}
                    className={cn("flex flex-col overflow-hidden rounded-lg border bg-background text-left transition-colors", on ? "border-brand ring-1 ring-brand" : "hover:bg-muted/50")}>
                    <div className="relative flex h-20 flex-col items-center justify-center gap-1 bg-gradient-to-br from-zinc-200 to-zinc-50 text-zinc-400">
                      {m.img ? <><Icon name="Image" size={22} strokeWidth={1.5} /><span className="text-[0.65rem] font-medium">Imagem oficial da marcação</span></>
                        : <span className="text-2xl font-semibold tracking-wider text-zinc-500">{m.glyph || m.code.split(" ")[0]}</span>}
                    </div>
                    <div className={cn("flex flex-col gap-0.5 px-3 py-2", on && "bg-brand/5")}>
                      <span className={cn("text-xs font-semibold", on ? "text-brand" : "text-foreground")}>{m.code}</span>
                      <span className="text-[0.7rem] leading-tight text-muted-foreground">{m.desc}{m.ex ? " · " + m.ex : ""}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {sel && sel.cand.length > 1 && (
          <div className="flex flex-col gap-2.5 rounded-lg border border-brand/40 bg-brand/5 p-4">
            <span className="text-sm font-semibold">Lentes compatíveis com esta marcação — selecione a lente</span>
            <div className="flex flex-wrap gap-2">
              {sel.cand.map((c) => { const id = sel.marca + " · " + c; return <Opt pill key={id} selected={s.lenteAtual === id} onClick={() => setP({ lenteAtual: id })}>{c}</Opt>; })}
            </div>
          </div>
        )}
        {sel && s.lenteAtual && s.lenteAtual.indexOf(sel.marca + " · ") === 0 && (
          <Alert variant="info" title="Lente identificada pela marcação">{s.lenteAtual.split(" · ")[1]}</Alert>
        )}
      </div>
    );
  }

  /* ---------- Etapa 3: Armação ---------- */
  renderStep3(IaButton, StepHead) {
    const s = this.state, setP = (p) => this.setState(p);
    const skuQ = s.sku.trim().toLowerCase();
    const skuResults = !s.frame && skuQ.length >= 2 ? Journey.FRAMES.filter((f) => (f.sku + " " + f.nome).toLowerCase().indexOf(skuQ) >= 0) : [];
    const mostraAro = s.origem === "uso" || s.epi || s.medidasCapturadas;
    const mvaCross = this.valMvaCross();
    const rxE = (k) => this.valRx("dnp", s.rx[k]);
    const rxB = (k) => () => this.setState((st) => ({ rx: Object.assign({}, st.rx, { [k]: this.fmtRxVal("dnp", st.rx[k]) }) }));
    const medB = (k) => () => this.setState((st) => { const v = st.med[k]; const ok = v && !this.valAltura(v); return { med: Object.assign({}, st.med, { [k]: ok ? this.num(v).toFixed(1).replace(".", ",") : v }) }; });
    return (
      <div className="flex flex-col gap-6">
        <StepHead title="Armação e medidas" sub="Informe a armação e as medidas de montagem. A escolha da armação (ex.: EPI) define os materiais disponíveis no catálogo de lentes." />
        <Section title="Armação">
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">Material da armação</span>
            <div className="flex flex-wrap gap-2.5">
              {FRAME_MATERIALS.map((m) => <Opt key={m.id} selected={s.frameMat === m.id} onClick={() => setP({ frameMat: m.id })}>{m.label}</Opt>)}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">Tipo</span>
            <div className="flex flex-wrap gap-2.5">
              {["Acetato", "Metal", "Fio de Nylon", "Balgrif", "Zilo"].map((t) => <Opt key={t} selected={s.tipo === t} onClick={() => setP({ tipo: t })}>{t}</Opt>)}
            </div>
          </div>
          <div className="flex flex-wrap gap-8 pt-1">
            <Checkbox checked={s.origem === "loja"} onChange={() => setP({ origem: "loja" })} label={"Armação da loja" + (s.frame ? " (" + this.fmt(s.frame.preco) + ")" : "")} />
            <Checkbox checked={s.origem === "uso"} onChange={() => setP({ origem: "uso" })} label="Armação de uso (cliente trouxe)" />
            <Checkbox checked={s.epi} onChange={(v) => setP(v ? { epi: true, material: "1.59", idxFilter: ["1.59"], lente: s.lente && Journey.LENSDATA[s.lente].mat === "1.59" ? s.lente : null } : { epi: false })} label="Armação tipo EPI (segurança)" />
          </div>
          {s.epi && <Alert variant="info" title="Armação EPI selecionada">Por norma de segurança, apenas Policarbonato 1.59 pode ser usado. Os demais materiais foram bloqueados.</Alert>}
          {s.origem === "loja" && (
            <div className="flex flex-col gap-3 border-t pt-4">
              <span className="text-sm font-semibold">Armação da loja — buscar por SKU</span>
              {!s.frame ? (
                <div className="relative max-w-[520px]">
                  <Field hideLabel label="SKU" placeholder="Digite o SKU ou o nome do modelo" value={s.sku} onChange={(e) => setP({ sku: e.target.value, frame: null })} helper="Ex.: RB5154, Vogue, Oakley, Gucci…" rightElement={<Icon name="Search" size={16} />} />
                  {skuResults.length > 0 && (
                    <div className="absolute left-0 right-0 top-11 z-20 overflow-hidden rounded-md border bg-popover shadow-md">
                      {skuResults.map((f) => (
                        <button key={f.sku} type="button" onClick={() => setP({ frame: f, sku: f.sku, tipo: f.tipo, frameMat: f.mat })} className="flex w-full flex-col gap-0.5 px-4 py-3 text-left hover:bg-accent">
                          <span className="text-sm font-medium"><span className="tabular text-muted-foreground">{f.sku}</span> — {f.nome}</span>
                          <span className="text-xs text-muted-foreground">{f.tipo} · MHA {f.mha} · ponte {f.ponte} · {this.fmt(f.preco)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex max-w-[680px] flex-wrap items-start justify-between gap-4 rounded-lg border border-brand bg-brand/5 px-4 py-3.5">
                  <div className="flex flex-col gap-1">
                    <span className="tabular text-xs text-muted-foreground">SKU {s.frame.sku}</span>
                    <span className="font-semibold">{s.frame.nome}</span>
                    <span className="text-xs text-muted-foreground">{s.frame.tipo} · MHA {s.frame.mha} · MVA {s.frame.mva} · ponte {s.frame.ponte} · DMA {s.frame.dma}</span>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="tabular font-semibold">{this.fmt(s.frame.preco)}</span>
                    <Button variant="outline" size="sm" onClick={() => setP({ frame: null, sku: "" })}>Trocar armação</Button>
                  </div>
                </div>
              )}
            </div>
          )}
          {mostraAro && (
            <div className="flex flex-col gap-3 border-t pt-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-sm font-semibold">Medidas da lente da armação</span>
                <span className="text-xs text-muted-foreground">opcional — ajudam o laboratório no cálculo da espessura</span>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,190px))] gap-3">
                {Journey.AROS.map((a) => (
                  <Field key={a.k} label={a.label + " (mm)"} placeholder="00,00" value={s.aro[a.k]} helper={a.desc}
                    error={this.valDec(s.aro[a.k], a.min, a.max) || (a.k === "mva" ? mvaCross : "")}
                    onChange={(e) => setP({ aro: Object.assign({}, s.aro, { [a.k]: e.target.value }) })}
                    onBlur={() => this.setState((st) => ({ aro: Object.assign({}, st.aro, { [a.k]: this.fmtDec(st.aro[a.k], a.min, a.max) }) }))} />
                ))}
              </div>
            </div>
          )}
          <div className="flex flex-col gap-3 border-t pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-sm font-semibold">Medidas de montagem</span>
                <span className="text-xs text-muted-foreground">Centro da pupila à base do aro, por olho, com a armação no rosto</span>
              </div>
              <IaButton onClick={() => setP({ capModal: "medidas", capPhase: "preview" })}>Captura de Medidas</IaButton>
            </div>
            <div className="grid max-w-[540px] grid-cols-[56px_repeat(2,minmax(120px,220px))] items-start gap-x-3 gap-y-1">
              <div /><span className="pb-1.5 text-xs font-semibold text-muted-foreground">DNP (mm)</span><span className="pb-1.5 text-xs font-semibold text-muted-foreground">Altura (mm)</span>
              {["OD", "OE"].map((e) => (
                <React.Fragment key={e}>
                  <span className="pt-2.5 text-sm font-semibold">{e}</span>
                  <Field hideLabel label={"dnp" + e} placeholder="00,0" value={s.rx["dnp" + e]} onChange={(ev) => setP({ rx: Object.assign({}, s.rx, { ["dnp" + e]: ev.target.value }) })} onBlur={rxB("dnp" + e)} error={rxE("dnp" + e)} />
                  <Field hideLabel label={"alt" + e} placeholder="0,0" value={s.med["altura" + e]} onChange={(ev) => setP({ med: Object.assign({}, s.med, { ["altura" + e]: ev.target.value }) })} onBlur={medB("altura" + e)} error={this.valAltura(s.med["altura" + e])} />
                </React.Fragment>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">DNP de 18 a 45 mm · altura de 10 a 40 mm, menor que a MVA da armação</span>
            {s.medidasCapturadas && <Alert variant="info" title="Medidas capturadas pela IA da Acert">Os valores lidos da foto prevalecem sobre as medidas do cadastro da armação.</Alert>}
          </div>
        </Section>
      </div>
    );
  }

  /* ---------- Mídia de exemplo (imagens remotas são bloqueadas no artefato) ---------- */
  media(x, h, opts = {}) {
    const s = this.state;
    const corTint = s.cor === "marrom" ? "rgb(107 79 58 / .38)" : s.cor === "verde" ? "rgb(62 92 79 / .38)" : "rgb(90 90 95 / .38)";
    const tint = x.id === "cor" ? corTint : x.id === "blue" ? "rgb(70 130 200 / .14)" : "transparent";
    return (
      <div className="relative overflow-hidden bg-zinc-100" style={{ height: h }}>
        {x.vid ? (
          <video key={x.vid} src={x.vid} autoPlay={!opts.thumb} muted playsInline controls={!!opts.controls} preload="metadata"
            onEnded={() => this.setState({ vidEnded: true })} onPlay={() => this.setState({ vidEnded: false })}
            onClick={opts.thumb ? undefined : (e) => { const v = e.currentTarget; if (v.ended) { v.currentTime = 0; v.play().catch(() => {}); } else if (v.paused) v.play().catch(() => {}); else v.pause(); }}
            className={cn("absolute inset-0 h-full w-full bg-black object-cover", !opts.thumb && "cursor-pointer")} />
        ) : x.src ? (
          <img src={x.src} alt={x.label} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-200 to-zinc-50 text-zinc-400">
            <Icon name={x.tipo === "Vídeo" ? "Film" : "Image"} size={opts.thumb ? 20 : 40} strokeWidth={1.5} />
            {!opts.thumb && <span className="absolute bottom-4 text-xs font-medium">Mídia de exemplo · {x.label}</span>}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0" style={{ background: tint }} />
        {!opts.thumb && x.vid && s.vidEnded && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/30">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-brand shadow"><Icon name="RotateCcw" size={26} /></span>
            <span className="text-xs font-semibold text-white">Clique para ver novamente</span>
          </div>
        )}
        {x.tipo === "Vídeo" && !x.vid && !opts.thumb && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/85 text-brand shadow"><Icon name="Play" size={26} fill="currentColor" /></span></div>
        )}
      </div>
    );
  }

  /* ---------- Etapa 4: Catálogo ---------- */
  renderStep4(StepHead, nPar) {
    const s = this.state, setP = (p) => this.setState(p);
    const isProg = this.isProg(), maxAbs = this.maxAbs(), recM = this.recMats(), lens = this.lensObj();
    const filt = s.idxFilter || (s.material ? [s.material] : []);
    const temAd = this.hasAdicao();
    const svSuffix = (!isProg && temAd) ? (s.tipoLente === "longe" ? " (visão de longe)" : " (visão de perto)") : "";
    const busca = s.fBusca.trim().toLowerCase();
    let baseCat = Journey.CAT.filter((l) => (isProg ? (s.fAd ? l.prog : true) : !l.prog));
    if (s.fEsf) baseCat = baseCat.filter((l) => Journey.ESFMAX[l.id] >= maxAbs);
    if (s.marca !== "Todas") baseCat = baseCat.filter((l) => l.marca === s.marca);
    if (busca) baseCat = baseCat.filter((l) => (l.marca + " " + l.nome).toLowerCase().indexOf(busca) >= 0);
    if (filt.length > 0) baseCat = baseCat.filter((l) => filt.indexOf(Journey.LENSDATA[l.id].mat) >= 0);
    const recIds = this.recLensIds();
    baseCat = baseCat.filter((l) => recIds.indexOf(l.id) >= 0).concat(baseCat.filter((l) => recIds.indexOf(l.id) < 0));
    const maxTxt = this.f2(maxAbs);
    const matNomeOf = (id) => { const mm = Journey.MATS.find((x) => x.id === id); return mm ? mm.nome : id; };
    const matRecTxt = recM.map((id) => id + " " + matNomeOf(id)).join(" ou ");
    const matFiltroDif = filt.length !== recM.length || recM.some((id) => filt.indexOf(id) < 0);
    const matMotivo = s.epi ? "Armação EPI: somente Policarbonato 1.59 é permitido." : this.isChild() ? "Idade ≤ 12 anos: material resistente a impacto é obrigatório." : maxAbs >= 3 ? "Grau " + maxTxt + " pede alto índice para reduzir espessura." : "Grau baixo — qualquer índice atende; o mais fino só muda estética e preço.";
    const filtros = [{ label: "Somente designs que atendem o grau", sub: s.fEsf ? "Grau máx. da receita: " + maxTxt : "Exibindo designs fora da faixa, sinalizados", on: s.fEsf, set: (v) => setP({ fEsf: v, showN: 4 }) }];
    if (isProg) filtros.push({ label: "Somente progressivas", sub: s.fAd ? "Conforme a adição " + (s.rx.adOD || "") + " / " + (s.rx.adOE || "") : "Incluindo visão simples — não atende a adição", on: s.fAd, set: (v) => setP({ fAd: v, showN: 4 }) });
    const expCur = Journey.EXPS.find((x) => x.id === s.exp) || Journey.EXPS[0];
    const expDesc = expCur.id === "design" ? (lens ? "Campos de visão do design " + lens.marca + " " + lens.nome + " — longe, intermediário e perto." : "Selecione uma lente para ver a demonstração do design.") : expCur.desc;
    const corSel = Journey.CORES.find((c) => c.id === s.cor);
    const simErro = this.props.simErroCatalogo;

    let list;
    if (s.catLoading) list = [0, 1, 2].map((i) => <div key={i} className="flex flex-col gap-3 rounded-lg border bg-card p-4"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/3" /><Skeleton className="h-16 w-full" /></div>);
    else if (simErro) list = <div className="rounded-lg border bg-card"><ErrorState onRetry={() => { setP({ catLoading: true }); clearTimeout(this.catT); this.catT = setTimeout(() => this.setState({ catLoading: false }), 700); }} /></div>;
    else if (!baseCat.length) list = <div className="rounded-lg border bg-card"><EmptyState title="Nenhum resultado encontrado" /></div>;
    else list = baseCat.slice(0, s.showN).map((l) => {
      const rec = recIds.indexOf(l.id) >= 0, sel = s.lente === l.id;
      const outEsf = Journey.ESFMAX[l.id] < maxAbs, outProg = isProg && !l.prog;
      const ld = Journey.LENSDATA[l.id], ldMat = Journey.MATS.find((mm) => mm.id === ld.mat);
      const preco = l.preco + ldMat.preco;
      const recWhy = rec ? (l.id === recIds[0] ? (this.blueNeed() ? "Melhor indicação: alto tempo de tela + o seu grau" : "Melhor equilíbrio técnico para esta receita") : "Também recomendada para o seu perfil") : "";
      const warn = outProg ? "Visão simples — não atende a adição da receita" : outEsf ? "Design atende até ±" + this.f2(Journey.ESFMAX[l.id]) + " — abaixo do grau" : "";
      return (
        <div key={l.id} role="button" onClick={() => setP({ lente: l.id, exp: "design", material: ld.mat })}
          className={cn("flex cursor-pointer flex-col gap-2 rounded-lg border bg-card p-4 transition-colors", sel ? (rec ? "border-green-500 bg-green-50" : "border-brand bg-brand/5") : "hover:bg-muted/50")}>
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-bold uppercase leading-snug tracking-wide">{l.marca} {l.nome}</span>
              {rec && <Chip variant="green" tone="soft" className="self-start"><Icon name="ThumbsUp" size={11} />Recomendada pelo sistema</Chip>}
            </div>
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full border", sel ? "border-brand bg-brand text-white" : "text-brand")}><Icon name={sel ? "Check" : "Plus"} size={14} strokeWidth={2.6} /></span>
          </div>
          {recWhy && <span className="text-xs font-medium text-green-700">{recWhy}</span>}
          {warn && <span className="text-xs font-medium text-yellow-700">{warn}</span>}
          <div className="flex items-end justify-between gap-2.5 text-xs text-muted-foreground">
            <div className="flex flex-col gap-0.5">
              <span>Material: <strong className="text-foreground">{ld.mat} — {ldMat.nome}</strong></span>
              <span>Esférico: <strong className="text-foreground">-{this.f2(Journey.ESFMAX[l.id])} até +{this.f2(Journey.ESFMAX[l.id])}</strong></span>
              <span>Cilíndrico: <strong className="text-foreground">-{this.f2(ld.cil)} até +0,00</strong></span>
              <span>Diâmetro: <strong className="text-foreground">{ld.diam} mm</strong></span>
            </div>
            <div className="flex flex-col gap-0.5 text-right">
              <span className="tabular text-lg font-semibold text-foreground">{this.fmt(preco)}</span>
              <span>ou {nPar}x de {this.fmt(preco / nPar)}</span><span>{Journey.CODES[l.id]}</span>
            </div>
          </div>
        </div>
      );
    });

    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[280px] flex-[0_0_360px]">
            <h1 className="text-2xl font-semibold">Catálogo de lentes</h1>
            <p className="mt-1 text-sm text-muted-foreground">{(isProg && s.fAd ? "Lentes progressivas" : isProg ? "Progressivas e visão simples" : "Lentes de visão simples" + svSuffix) + " · " + baseCat.length + (baseCat.length === 1 ? " design" : " designs") + " conforme os filtros"}</p>
          </div>
          <div className="flex min-w-[380px] flex-[1_1_420px] items-center gap-3.5 rounded-lg border bg-card px-3.5 py-2">
            <div title={"Recomendado: " + matRecTxt + " — " + matMotivo} className="flex w-[150px] shrink-0 flex-col border-r pr-3">
              <span className="whitespace-nowrap text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground">Material da lente</span>
              <span className="text-xs text-muted-foreground">Ø 58,00 mm</span>
            </div>
            <div className="nosb flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
              {Journey.MATS.map((m) => {
                const selI = filt.indexOf(m.id) >= 0, recI = m.id === recM[0], blkI = s.epi && m.id !== "1.59";
                return (
                  <button key={m.id} type="button" title={blkI ? "Bloqueado: armação EPI exige Policarbonato 1.59" : m.nome + " · incluso" + (recI ? " · índice recomendado para esta receita" : "")}
                    onClick={() => { if (!blkI) setP({ idxFilter: selI ? filt.filter((x) => x !== m.id) : filt.concat([m.id]), showN: 4 }); }}
                    className={cn("inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-xs font-medium", selI ? "border-brand bg-brand text-white" : recI ? "text-brand" : "text-muted-foreground", blkI && "cursor-not-allowed opacity-40")}>
                    {recI && <Icon name="ThumbsUp" size={11} />}<span className="font-semibold">{m.id}</span><span>{m.nome}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex w-9 shrink-0 justify-end">
              {matFiltroDif && <Button variant="outline" size="icon" title="Usar material recomendado" className="h-9 w-9 rounded-full border-brand text-brand" onClick={() => setP({ idxFilter: recM.slice(), material: recM[0], showN: 4 })}><Icon name="RotateCcw" size={14} /></Button>}
            </div>
          </div>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-[360px_minmax(0,1fr)] 2xl:grid-cols-[360px_minmax(0,1fr)_140px]">
          <div className="flex flex-col gap-3">
            <Field hideLabel label="Pesquisar" placeholder="Pesquisar lente ou marca" value={s.fBusca} onChange={(e) => setP({ fBusca: e.target.value, showN: 4 })} rightElement={<Icon name="Search" size={16} />} />
            <div className="-mt-3 flex flex-col gap-3 rounded-lg border bg-card p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filtros</span>
              {filtros.map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <Switch checked={f.on} onChange={f.set} />
                  <div className="flex-1"><div className="text-sm font-medium">{f.label}</div><div className="text-xs text-muted-foreground">{f.sub}</div></div>
                </div>
              ))}
            </div>
            <div className="nosb flex gap-2 overflow-x-auto">
              {["Todas", "Zeiss", "Essilor", "Hoya"].map((b) => <Opt pill key={b} selected={s.marca === b} onClick={() => setP({ marca: b, showN: 4 })} className="shrink-0 px-4 py-1.5 text-xs font-semibold">{b}</Opt>)}
            </div>
            {list}
            {!s.catLoading && !simErro && baseCat.length > s.showN && <Button variant="outline" onClick={() => setP({ showN: s.showN + 4 })}>Carregar mais</Button>}
          </div>
          <div className="flex flex-col overflow-hidden rounded-lg border bg-card">
            {this.media(expCur, 440)}
            <div className="flex flex-col gap-2 border-t px-5 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-semibold">{expCur.label}</span>
                <Chip variant="blue" tone="soft">{expCur.tipo}</Chip>
                {expCur.id === "cor" && <span className="text-xs text-muted-foreground">Simulando: {corSel && corSel.id ? corSel.label : "Cinza"}</span>}
              </div>
              <span className="text-sm text-muted-foreground">{expDesc}</span>
              {expCur.id === "design" && lens && (
                <ul className="grid list-disc gap-x-5 gap-y-1 pl-4 text-sm md:grid-cols-2">{lens.benef.map((b) => <li key={b}>{b}</li>)}</ul>
              )}
            </div>
          </div>
          <div className="nosb flex gap-2.5 overflow-x-auto lg:col-span-2 2xl:col-span-1 2xl:max-h-[620px] 2xl:flex-col 2xl:overflow-y-auto">
            {Journey.EXPS.map((x) => (
              <button key={x.id} type="button" onClick={() => setP({ exp: x.id, vidEnded: false })}
                className={cn("w-[140px] shrink-0 overflow-hidden rounded-lg border bg-card text-left", s.exp === x.id && "border-2 border-brand")}>
                <div className="pointer-events-none">{this.media(x, 72, { thumb: true })}</div>
                <div className={cn("px-2 py-1.5 text-[0.7rem] font-semibold leading-tight", s.exp === x.id ? "text-brand" : "text-muted-foreground")}>{x.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Etapa 5: Tratamentos ---------- */
  renderStep5(StepHead) {
    const s = this.state, setP = (p) => this.setState(p);
    const lens = this.lensObj(), fotoOn = !!s.trat.foto;
    return (
      <div className="flex flex-col gap-6">
        <StepHead title="Tratamentos e coloração" sub="Tratamentos já inclusos na lente escolhida aparecem marcados — sem custo adicional. Você pode escolher 1 tratamento adicional." />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3">
          {Journey.TREATS.map((t) => {
            const incluso = lens && lens.incl.indexOf(t.id) >= 0;
            const blocked = t.id === "ar" && this.arBlocked() && !incluso;
            const sel = incluso || s.trat[t.id];
            const recNote = t.id === "blue" && this.blueNeed() && !incluso ? "Recomendado: " + (s.tela === "Muito" ? "6h+ de tela por dia" : "hobby com telas") : t.id === "risco" && this.isChild() ? "Recomendado para crianças" : "";
            const click = () => {
              if (incluso || blocked) return;
              const nt = {};
              Journey.TREATS.forEach((x) => { nt[x.id] = lens && lens.incl.indexOf(x.id) >= 0 ? s.trat[x.id] : false; });
              const on = !s.trat[t.id]; nt[t.id] = on;
              const patch = { trat: nt };
              if (t.id === "foto" && on && s.cor) patch.cor = null;
              setP(patch);
            };
            return (
              <div key={t.id} role="button" onClick={click} title={blocked ? "Bloqueado: profissão com alta temperatura/poeira — o antirreflexo pode craquelar" : ""}
                className={cn("flex min-h-[140px] flex-col gap-2 rounded-lg border bg-card p-5 transition-colors", sel ? "border-green-500 bg-green-50" : "hover:bg-muted/50", (incluso || blocked) ? "cursor-default" : "cursor-pointer", blocked && "opacity-60")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{t.nome}</span>
                  {incluso && <Chip variant="green" tone="soft">Incluso na lente</Chip>}
                  {blocked && <Icon name="Lock" size={16} className="text-muted-foreground" />}
                  {!incluso && !blocked && sel && <span className="grid h-6 w-6 place-items-center rounded-full bg-green-500 text-white"><Icon name="Check" size={14} strokeWidth={3} /></span>}
                </div>
                <span className="text-sm text-muted-foreground">{t.desc}</span>
                <button type="button" onClick={(e) => { e.stopPropagation(); setP({ expModal: t.id }); }} className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-brand hover:underline"><Icon name="Play" size={12} fill="currentColor" />Ver exemplo</button>
                {blocked && <span className="text-xs font-medium text-yellow-700">Não indicado para {s.prof}: calor e partículas danificam a camada antirreflexo.</span>}
                {recNote && <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700"><Icon name="ThumbsUp" size={11} />{recNote}</span>}
                <span className="tabular mt-auto text-sm">{incluso ? "R$ 0,00 — já incluso" : blocked ? "indisponível" : (sel ? "+ " : "") + this.fmt(t.preco)}</span>
              </div>
            );
          })}
        </div>
        <Section title={<span className="flex items-baseline gap-3">Coloração <span className="text-sm font-normal text-muted-foreground">+ R$ 160,00 · opcional</span></span>}
          action={<button type="button" onClick={() => setP({ expModal: "cor" })} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"><Icon name="Play" size={12} fill="currentColor" />Ver exemplo</button>}>
          <div className="flex flex-wrap gap-3">
            {Journey.CORES.map((c) => (
              <Opt key={c.label} selected={s.cor === c.id} disabled={fotoOn && !!c.id} onClick={() => setP({ cor: c.id })} className="flex items-center gap-2.5 py-3">
                <span className="h-5 w-5 rounded-full border" style={{ background: c.swatch }} />{c.label}
              </Opt>
            ))}
          </div>
          {fotoOn && <Alert variant="warning" title="Coloração incompatível">A coloração é incompatível com o tratamento Fotossensível — a lente já escurece automaticamente na luz do sol.</Alert>}
          {s.cor && this.matHighIndex() && <Alert variant="warning" title="Coloração em material de alto índice">O laboratório pode não indicar coloração para o material {s.material} — o resultado da tintura pode ficar irregular. Confirme antes de fechar.</Alert>}
        </Section>
      </div>
    );
  }

  /* ---------- Etapa 6: Resumo ---------- */
  renderStep6(StepHead, { total, parcelaResumo, term, termNeeded }) {
    const s = this.state, setP = (p) => this.setState(p);
    const lens = this.lensObj(), mat = this.matObj(), isProg = this.isProg(), temAd = this.hasAdicao(), maxAbs = this.maxAbs();
    const frame = this.framePreco();
    const resumo = [];
    resumo.push({ t: s.origem === "loja" && s.frame ? "Armação " + s.frame.nome : "Armação " + s.tipo, d: (s.origem === "loja" ? "Armação da loja" + (s.frame ? " · SKU " + s.frame.sku : "") : "Armação do cliente") + (s.epi ? " · EPI" : ""), v: frame ? this.fmt(frame) : "—", go: 3 });
    if (lens) {
      const corLabel = s.corredor === "premium" ? "" : s.corredor === "padrao" ? " · corredor padrão" : " · corredor compacto";
      resumo.push({ t: lens.marca + " " + lens.nome, d: (isProg ? "Progressiva" : temAd ? (s.tipoLente === "perto" ? "Visão simples · perto" : "Visão simples · longe") : "Visão simples") + corLabel + (mat ? " · material " + mat.id + " — " + mat.nome : ""), v: this.fmt(lens.preco + (mat ? mat.preco : 0) + this.corredorAdj()), go: 4 });
    }
    Journey.TREATS.forEach((t) => {
      const incluso = lens && lens.incl.indexOf(t.id) >= 0;
      if (incluso) resumo.push({ t: t.nome, d: "Incluso na lente", v: "R$ 0,00", go: 5 });
      else if (s.trat[t.id]) resumo.push({ t: t.nome, d: "Tratamento adicional", v: this.fmt(t.preco), go: 5 });
    });
    if (s.cor) resumo.push({ t: "Coloração " + s.cor, d: "Tintura de fábrica", v: this.fmt(160), go: 5 });
    const lensTotOf = (c) => c.preco + Journey.MATS.find((m) => m.id === Journey.LENSDATA[c.id].mat).preco;
    const lower = lens ? Journey.CAT.filter((c) => c.id !== lens.id && c.prog === lens.prog && Journey.ESFMAX[c.id] >= maxAbs && !(s.epi && Journey.LENSDATA[c.id].mat !== "1.59"))
      .map((c) => ({ c, save: lensTotOf(lens) - lensTotOf(c) })).filter((x) => x.save > 0).sort((a, b) => a.save - b.save)[0] : null;
    const toggles = [];
    Journey.TREATS.forEach((t) => { const incluso = lens && lens.incl.indexOf(t.id) >= 0; if (!incluso && s.trat[t.id]) toggles.push({ nome: t.nome, precoTxt: "− " + this.fmt(t.preco).slice(3), off: () => setP({ trat: Object.assign({}, s.trat, { [t.id]: false }) }) }); });
    if (s.cor) toggles.push({ nome: "Coloração " + s.cor, precoTxt: "− 160,00", off: () => setP({ cor: null }) });
    const parcelasOpts = ["1", "3", "6", "10", "12"].filter((p) => parseInt(p, 10) <= 12).map((p) => ({ value: p, label: p + "x sem juros" }));
    const sigDown = (e) => { if (!this.sigEl) return; this.drawing = true; const p = this.sigPos(e); const ctx = this.sigEl.getContext("2d"); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke(); e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId); };
    const sigMove = (e) => { if (!this.drawing || !this.sigEl) return; const p = this.sigPos(e); const ctx = this.sigEl.getContext("2d"); ctx.lineTo(p.x, p.y); ctx.stroke(); };
    const sigUp = () => { if (!this.drawing) return; this.drawing = false; if (this.sigEl) setP({ assinado: true, sigData: this.sigEl.toDataURL() }); };
    const clearSig = () => { if (this.sigEl) { const ctx = this.sigEl.getContext("2d"); ctx.clearRect(0, 0, this.sigEl.width, this.sigEl.height); } setP({ assinado: false, sigData: null }); };
    return (
      <div className="flex flex-col gap-6">
        <StepHead title="Resumo, negociação e assinatura" sub="Revise com o cliente. Qualquer item pode ser editado sem recomeçar." />
        <div className="grid items-start gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <Section title="Itens do pedido">
              <div className="-mt-1 flex flex-col">
                {resumo.map((r) => (
                  <div key={r.t} className="flex items-center gap-3 border-t py-3">
                    <div className="min-w-0 flex-1"><div className="text-sm font-medium">{r.t}</div><div className="text-xs text-muted-foreground">{r.d}</div></div>
                    <span className="tabular text-sm">{r.v}</span>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-brand hover:text-brand" title="Editar" onClick={() => this.goStep(r.go)}><Icon name="Pencil" size={15} /></Button>
                  </div>
                ))}
                <div className="mt-1.5 flex items-baseline justify-between border-t-2 border-zinc-900 pt-3.5">
                  <span className="font-semibold">Total</span><span className="tabular text-2xl font-semibold">{this.fmt(total)}</span>
                </div>
                <div className="mt-2 flex items-center justify-end gap-2.5">
                  <span className="text-sm text-muted-foreground">Parcelamento</span>
                  <div className="w-[170px]"><SelectField hideLabel noMessage label="Parcelamento" value={s.parcelas} onChange={(v) => setP({ parcelas: v })} options={parcelasOpts} /></div>
                </div>
                <div className="mt-1 text-right text-sm text-muted-foreground">{parcelaResumo}</div>
              </div>
            </Section>
            <div className="overflow-hidden rounded-lg border bg-card">
              <button type="button" onClick={() => setP({ negOpen: !s.negOpen })} className="flex min-h-[56px] w-full items-center justify-between gap-3 px-6 py-4 text-left hover:bg-muted/50">
                <span className="font-semibold">Cliente achou caro? Sugestões para reduzir o valor</span>
                <Icon name="ChevronDown" size={18} className={cn("text-muted-foreground transition-transform", s.negOpen && "rotate-180")} />
              </button>
              {s.negOpen && (
                <div className="flex flex-col gap-5 border-t px-6 py-5">
                  {isProg && (
                    <div className="flex flex-col gap-2.5">
                      <span className="text-sm font-semibold">Corredor da lente (design)</span>
                      <div className="flex flex-wrap gap-2.5">
                        {[{ id: "premium", label: "Premium (atual)", d: 0 }, { id: "padrao", label: "Padrão", d: -300 }, { id: "compacto", label: "Compacto", d: -550 }].map((c) => (
                          <Opt key={c.id} selected={s.corredor === c.id} onClick={() => setP({ corredor: c.id })} className="flex flex-col items-center gap-0.5">
                            <span>{c.label}</span><span className="tabular text-xs opacity-75">{c.d ? "− " + this.fmt(-c.d).slice(3) : "R$ 0,00"}</span>
                          </Opt>
                        ))}
                      </div>
                      {s.corredor === "compacto" && <span className="text-xs font-medium text-yellow-700">Corredor compacto reduz o campo de visão intermediária. Será destacado no termo de ciência.</span>}
                    </div>
                  )}
                  {lower && (
                    <div className="flex flex-wrap items-center gap-3.5 border-t pt-4">
                      <div className="min-w-[220px] flex-1">
                        <div className="text-sm font-semibold">Trocar para {lower.c.marca} {lower.c.nome} (economia de {this.fmt(lower.save)})</div>
                        <div className="text-xs font-medium text-yellow-700">Design {lower.c.prog ? "progressivo" : "de visão simples"} mais simples — material {Journey.LENSDATA[lower.c.id].mat}{lower.c.incl.length < lens.incl.length ? " · perde tratamentos inclusos" : ""}.</div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setP({ lente: lower.c.id, material: Journey.LENSDATA[lower.c.id].mat })}>Aplicar</Button>
                    </div>
                  )}
                  {toggles.length > 0 && (
                    <div className="flex flex-col gap-3 border-t pt-4">
                      <span className="text-sm font-semibold">Remover tratamentos opcionais</span>
                      {toggles.map((tt) => (
                        <div key={tt.nome} className="flex items-center justify-between gap-3">
                          <span className="text-sm">{tt.nome} <span className="tabular text-xs text-muted-foreground">{tt.precoTxt}</span></span>
                          <Switch checked={true} onChange={tt.off} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {termNeeded && (
              <section className="flex flex-col gap-3 rounded-lg border-2 border-yellow-500 bg-card p-6">
                <div className="flex items-center gap-2.5"><Icon name="CircleAlert" size={20} className="text-yellow-600" /><span className="font-semibold">Termo de ciência — itens não recomendados</span></div>
                <span className="text-sm text-muted-foreground">O cliente optou por itens diferentes da recomendação técnica do sistema:</span>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">{term.map((ti) => <li key={ti}>{ti}</li>)}</ul>
                <span className="text-xs text-muted-foreground">Declaro estar ciente de que as escolhas acima podem comprometer estética, conforto visual ou durabilidade, conforme orientação recebida.</span>
                <Checkbox checked={s.aceite} onChange={(v) => setP({ aceite: v })} label="O cliente leu e concorda com o termo" />
              </section>
            )}
            <Section title="Assinatura do cliente" action={<Button variant="ghost" size="sm" icon="Eraser" onClick={clearSig} className="text-muted-foreground">Limpar</Button>}>
              <canvas ref={this.attachSig} width="640" height="180" onPointerDown={sigDown} onPointerMove={sigMove} onPointerUp={sigUp} onPointerLeave={sigUp}
                className="h-auto w-full cursor-crosshair rounded-lg border-2 border-dashed border-zinc-300 bg-white" style={{ touchAction: "none" }} />
              <span className="text-center text-xs text-muted-foreground">Assine com o dedo ou mouse · {s.client ? s.client.nome : "Venda consumidor"}</span>
            </Section>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Diálogos ---------- */
  renderCaptureDialog() {
    const s = this.state, setP = (p) => this.setState(p);
    const med = s.capModal === "medidas";
    const rows = med
      ? [{ k: "MHA / MVA", v: "52,00 / 40,00 mm" }, { k: "Ponte / DMA", v: "18,00 / 57,00 mm" }, { k: "DNP OD / OE", v: "31 / 30 mm" }, { k: "Altura OD / OE", v: "20,0 / 20,5 mm" }]
      : [{ k: "OD · esf / cil / eixo", v: "−2,25 / −0,75 / 90°" }, { k: "OE · esf / cil / eixo", v: "−2,00 / −0,50 / 85°" }, { k: "Adição OD / OE", v: "+1,50 / +1,25" }];
    const close = () => setP({ capModal: null, capPhase: "preview" });
    const apply = () => {
      if (!med) setP({ rx: Object.assign({}, s.rx, { esfOD: "-2,25", cilOD: "-0,75", eixoOD: "90", esfOE: "-2,00", cilOE: "-0,50", eixoOE: "85", adOD: "+1,50", adOE: "+1,25" }), tipoLente: "multifocal", capModal: null, capPhase: "preview" });
      else setP({ aro: { mha: "52,00", mva: "40,00", ponte: "18,00", dma: "57,00" }, rx: Object.assign({}, s.rx, { dnpOD: "31", dnpOE: "30" }), med: { alturaOD: "20,0", alturaOE: "20,5" }, medidasCapturadas: true, capModal: null, capPhase: "preview" });
    };
    const actions = s.capPhase === "preview" ? [<Button key="c" icon="Camera" onClick={() => { setP({ capPhase: "analyzing" }); setTimeout(() => this.setState((st) => st.capModal ? { capPhase: "done" } : {}), 2000); }}>Capturar foto</Button>]
      : s.capPhase === "done" ? [<Button key="r" variant="outline" onClick={() => setP({ capPhase: "preview" })}>Refazer</Button>, <Button key="a" onClick={apply}>{med ? "Usar medidas" : "Usar na receita"}</Button>]
      : [<Button key="l" loading>Analisando</Button>];
    const corner = "absolute h-8 w-8 border-sky-400";
    return (
      <BaseDialog open={!!s.capModal} size="xs" onClose={close} actions={actions}
        title={<span className="flex items-center gap-2.5 text-2xl font-semibold">{med ? "Captura de Medidas" : "Captura da Receita"}<Chip variant="brand" className="font-semibold">IA ACERT</Chip></span>}
        description={med ? "Fotografe o cliente usando os óculos. A IA da Acert extrai as medidas da armação e preenche os campos." : "Fotografe a receita do cliente. A IA da Acert lê a imagem e preenche os campos automaticamente."}>
        <div className="flex flex-col gap-5 p-6">
          <div className="relative flex h-[260px] items-center justify-center overflow-hidden rounded-lg bg-zinc-900">
            <span className={cn(corner, "left-4 top-4 rounded-tl-md border-l-[3px] border-t-[3px]")} /><span className={cn(corner, "right-4 top-4 rounded-tr-md border-r-[3px] border-t-[3px]")} />
            <span className={cn(corner, "bottom-4 left-4 rounded-bl-md border-b-[3px] border-l-[3px]")} /><span className={cn(corner, "bottom-4 right-4 rounded-br-md border-b-[3px] border-r-[3px]")} />
            {s.capPhase === "preview" && (
              <div className="flex flex-col items-center gap-3.5 px-10 text-center text-white/85">
                <Icon name={med ? "Glasses" : "FileText"} size={52} strokeWidth={1.6} />
                <span className="text-sm">{med ? "Posicione o rosto do cliente com os óculos dentro do quadro" : "Posicione a receita dentro do quadro"}</span>
              </div>
            )}
            {s.capPhase === "analyzing" && (
              <>
                <div className="absolute inset-0 overflow-hidden"><div className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_18px_2px_rgba(56,189,248,.6)]" style={{ animation: "capscan 1.4s ease-in-out infinite" }} /></div>
                <div className="z-10 flex flex-col items-center gap-3.5 text-white/90"><Icon name="LoaderCircle" size={40} className="text-sky-400" strokeWidth={2.4} /><span className="text-sm font-medium">IA da Acert analisando a imagem…</span></div>
              </>
            )}
            {s.capPhase === "done" && (
              <div className="z-10 flex flex-col items-center gap-2.5 text-white"><span className="grid h-14 w-14 place-items-center rounded-full bg-green-500"><Icon name="Check" size={30} strokeWidth={2.6} /></span><span className="font-semibold">Leitura concluída</span></div>
            )}
          </div>
          {s.capPhase === "done" && (
            <div className="overflow-hidden rounded-lg border">
              <div className="bg-muted/60 px-3.5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">Dados extraídos pela IA</div>
              {rows.map((r) => <div key={r.k} className="flex justify-between gap-3 border-t px-3.5 py-2.5 text-sm"><span className="text-muted-foreground">{r.k}</span><span className="tabular font-semibold">{r.v}</span></div>)}
            </div>
          )}
        </div>
      </BaseDialog>
    );
  }
  renderExpDialog() {
    const s = this.state;
    const x = Journey.EXPS.find((e) => e.id === s.expModal);
    if (!x) return null;
    const lens = this.lensObj();
    const desc = x.id === "design" ? (lens ? "Campos de visão do design " + lens.marca + " " + lens.nome + " — longe, intermediário e perto." : "Selecione uma lente para ver a demonstração do design.") : x.desc;
    return (
      <BaseDialog open size="md" hideFooter onClose={() => this.setState({ expModal: null })}
        title={<span className="flex items-center gap-2.5 text-2xl font-semibold">{x.label}<Chip variant="blue" tone="soft">{x.tipo}</Chip></span>} description={desc}>
        <div className="mt-4">{this.media(x, 380, { controls: true })}</div>
      </BaseDialog>
    );
  }
}

/* ---------------- App (shell v2: Sidebar + conteúdo bg-zinc-100) ---------------- */
function App() {
  const [route, setRoute] = useState("/optical-journey");
  const [noPerm, setNoPerm] = useState(false);
  const [simErro, setSimErro] = useState(false);
  const [totem, setTotem] = useState(false);
  const [panel, setPanel] = useState(false);
  const [newCpf, setNewCpf] = useState("");
  const [newName, setNewName] = useState("");
  const [pendingClient, setPendingClient] = useState(null);
  const scrollRef = useRef(null);
  useEffect(() => { document.documentElement.style.fontSize = totem ? "18px" : "16px"; }, [totem]);
  // sem permissão: quem chega pela rota volta para a home (padrão store-transfers/new)
  useEffect(() => { if (noPerm && route === "/optical-journey") setRoute("/"); }, [noPerm, route]);
  const go = (r) => { setRoute(r); if (scrollRef.current) scrollRef.current.scrollTop = 0; };
  const all = MENU_TOOLS.concat(MENU_GENERAL, MENU_TOOLS[9].children);
  const item = all.find((m) => m.route === route) || EXTRA_ROUTES[route];
  const onJourney = route === "/optical-journey";

  let page;
  if (route === "/sales") page = (
    <div className="flex min-h-full flex-col"><SalesSectionNav /><Placeholder item={{ label: "Lista de vendas", route: "/sales", kind: "v1", tag: "v1-sales-list", view: "views/SalesList" }} /></div>
  );
  else if (route === "/customers/customer-new") page = (
    <Placeholder item={item}>
      <div className="mt-4 flex w-full max-w-md flex-col gap-3 rounded-lg border border-dashed border-orange-300 bg-orange-50/50 p-4 text-left">
        <span className="text-xs font-semibold uppercase tracking-wider text-orange-700">Controle do protótipo · simula o cadastro feito na v1</span>
        <Field label="CPF" value={newCpf} disabled onChange={() => {}} />
        <Field label="Nome do cliente" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nome completo" />
        <Button disabled={!newName.trim()} onClick={() => { setPendingClient({ nome: newName.trim(), cpf: newCpf, desde: "hoje", idade: 35, usaOculos: false, compras: [], oldRx: null }); setNewName(""); go("/optical-journey"); }}>Concluir cadastro e voltar à jornada</Button>
      </div>
    </Placeholder>
  );
  else if (route === "/print") page = (
    <Placeholder item={item}><Button variant="outline" icon="ArrowLeft" className="mt-2" onClick={() => go("/optical-journey")}>Voltar à jornada</Button></Placeholder>
  );
  else if (!onJourney && item) page = <Placeholder item={item} />;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-100">
      <Sidebar route={route === "/print" || route === "/customers/customer-new" ? (route === "/print" ? "/optical-journey" : "/customers") : route} go={go} noPerm={noPerm} />
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {/* A jornada fica montada para preservar o estado ao ir para telas v1 (cadastro de cliente, impressão) */}
        <div style={{ display: onJourney ? "block" : "none", minHeight: "100%" }}>
          {!noPerm && <Journey go={go} scrollRef={scrollRef} simErroCatalogo={simErro} pendingClient={pendingClient} onClientConsumed={() => setPendingClient(null)}
            goNewCustomer={(cpf) => { setNewCpf(cpf); go("/customers/customer-new"); }} />}
        </div>
        {!onJourney && page}
      </div>

      {/* Controles do protótipo (não fazem parte da tela) */}
      <div className="fixed bottom-28 right-6 z-40 flex flex-col items-end gap-2">
        {panel && (
          <div className="w-80 rounded-lg border-2 border-dashed border-orange-300 bg-white p-4 shadow-lg">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-orange-700">Controles do protótipo</div>
            <div className="flex flex-col gap-3 text-sm">
              <Toggle label="Modo totem (fonte maior)" checked={totem} onChange={setTotem} />
              <Toggle label="Simular erro no catálogo" checked={simErro} onChange={setSimErro} />
              <Toggle label="Simular usuário sem permissão" checked={noPerm} onChange={setNoPerm} />
              <div className="border-t pt-3 text-xs text-muted-foreground">
                <div className="mb-1 font-semibold text-foreground">CPFs de teste</div>
                412.318.256-08 — com exame de hoje<br />123.456.789-00 — receita antiga no sistema<br />089.446.712-31 — sem receita<br />outro CPF com 11 dígitos — não encontrado
              </div>
            </div>
          </div>
        )}
        <button type="button" onClick={() => setPanel(!panel)} className="flex items-center gap-2 rounded-full border-2 border-dashed border-orange-300 bg-white px-4 py-2 text-xs font-semibold text-orange-700 shadow">
          <Icon name="FlaskConical" size={14} />Protótipo
        </button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
