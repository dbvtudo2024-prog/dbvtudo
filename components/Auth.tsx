
import React, { useState, useEffect, useMemo } from 'react';
import { Mail, Lock, User, Shield, MapPin, Briefcase, Phone, ChevronLeft, Eye, EyeOff, UserCircle } from 'lucide-react';
import { ClubType, UserProfile } from '../types';
import { supabase, supabaseQfpy, setActiveSupabaseProject, authenticateUserMultiProject, resetPasswordMultiProject, updateUserProfile, fetchFuncoes, DEFAULT_CARGOS, getCachedFuncoes, saveLocalFaixaSpecialties } from '../services/supabaseService';
import { syncUserCloudDataNow } from '../services/userCloudSync';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { requireOnlineOrWarn } from '../services/offlineService';

interface AuthProps {
  onLoginSuccess: (isGuest?: boolean) => void;
  view: 'LOGIN' | 'SIGNUP';
  onViewChange: (view: 'LOGIN' | 'SIGNUP') => void;
  navStyle?: 'GLASSY' | 'CLASSIC';
}

const InputField = ({
  icon: Icon,
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  inputMode,
  autoComplete,
  isGlassy = true
}: any) => (
  <div className="space-y-1.5 w-full">
    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors z-10">
        <Icon size={17} />
      </div>
      <input 
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        spellCheck={spellCheck}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className={`w-full rounded-2xl py-3 pl-11 pr-4 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-500 transition-all placeholder:text-slate-400/70 dark:placeholder:text-slate-500 ${
          isGlassy
            ? 'glassy-auth-input'
            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm'
        }`}
      />
    </div>
  </div>
);

const Auth: React.FC<AuthProps> = ({ onLoginSuccess, view, onViewChange, navStyle = 'GLASSY' }) => {
  const isGlassy = navStyle === 'GLASSY';
  const isOnline = useOnlineStatus();
  const [showPassword, setShowPassword] = useState(false);
  const [clubType, setClubType] = useState<ClubType>(ClubType.PATHFINDER);
  const [isLogoWobbling, setIsLogoWobbling] = useState(false);
  const [transitionCount, setTransitionCount] = useState(0);

  const handleSwitchView = (nextView: 'LOGIN' | 'SIGNUP') => {
    if (nextView === view) return;
    setError(null);
    setResetMessage(null);
    setTransitionCount((c) => c + 1);
    onViewChange(nextView);
  };

  const handleLogoClick = () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(12);
      }
    } catch {}
    setIsLogoWobbling(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsLogoWobbling(true);
      });
    });
  };
  
  // Estados para capturar dados
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    clubName: '',
    cargo: '',
    phone: ''
  });

  const [loginData, setLoginData] = useState(() => {
    let savedEmail = '';
    try {
      savedEmail = localStorage.getItem('dbv_last_login_email') || '';
    } catch {}
    return {
      email: savedEmail,
      password: ''
    };
  });

  const [cargos, setCargos] = useState<string[]>(() => getCachedFuncoes());

  useEffect(() => {
    fetchFuncoes().then(loadedCargos => {
      if (loadedCargos && loadedCargos.length > 0) {
        setCargos(loadedCargos);
      }
    });
  }, []);

  const availableCargos = useMemo(() => {
    if (formData.cargo && !cargos.includes(formData.cargo)) {
      return [formData.cargo, ...cargos];
    }
    return cargos;
  }, [cargos, formData.cargo]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = async () => {
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPassword = formData.password.trim();

    if (!cleanEmail || !cleanPassword || !formData.name.trim()) {
      setError("Preencha os campos obrigatórios.");
      return;
    }

    if (!isOnline) {
      const msg = "Você está sem internet. Conecte-se para criar uma conta, ou entre sem login para usar o app offline.";
      setError(msg);
      requireOnlineOrWarn('Criar Nova Conta', msg, 'Na tela Entrar você pode tocar em "Entrar sem login" para navegar offline.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResetMessage(null);

    try {
      setActiveSupabaseProject('qfpy');
      const { data, error: authError } = await supabaseQfpy.auth.signUp({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (authError) throw authError;

      if (data.user) {
        // Criar perfil na tabela Usuarios
        const profile: Partial<UserProfile> = {
          user_id: data.user.id,
          nome: formData.name.trim(),
          telefone: formData.phone.trim(),
          clube: formData.clubName.trim(),
          funçao: formData.cargo,
          clubes: clubType === ClubType.PATHFINDER ? "Desbravador" : "Aventureiro",
        };

        const { error: profileError } = await updateUserProfile(profile);
        if (profileError) console.error("Erro ao criar perfil:", profileError);

        try {
          localStorage.setItem('dbv_last_login_email', cleanEmail);
        } catch {}

        const newProfileObj = {
          name: formData.name.trim(),
          email: cleanEmail,
          tipo: profile.clubes,
          clube: formData.clubName.trim(),
          cargo: formData.cargo,
          telefone: formData.phone.trim(),
          avatar: "",
          isAdmin: cleanEmail === 'ronaldosonic@gmail.com' || cleanEmail === 'dbvtudo2024@gmail.com'
        };

        // Salvar no localStorage para compatibilidade legada
        localStorage.setItem(`dbv_tudo_global_user_profile`, JSON.stringify(newProfileObj));
        try {
          localStorage.setItem(`dbv_profile_backup_${cleanEmail}`, JSON.stringify(newProfileObj));
        } catch {}

        onLoginSuccess(false);
      }
    } catch (err: any) {
      if (err?.message === 'Failed to fetch' || err?.name === 'AuthRetryableFetchError' || err?.message?.includes('Failed to fetch')) {
        setError("Não foi possível conectar ao servidor. Verifique sua conexão com a internet.");
      } else {
        setError(err.message || "Erro ao cadastrar.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderSignup = () => (
    <div key="signup-panel" className="animate-auth-to-signup space-y-4">
      <div className="space-y-3.5">
        {error && (
          <div className="bg-red-500/10 dark:bg-red-900/30 border border-red-400/30 text-red-600 dark:text-red-300 p-3.5 rounded-2xl text-xs font-bold animate-slide-up backdrop-blur-sm">
            {error}
          </div>
        )}

        <InputField
          name="name"
          icon={User}
          label="Nome Completo"
          placeholder="Seu nome completo"
          required
          value={formData.name}
          onChange={handleInputChange}
          isGlassy={isGlassy}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <InputField 
            name="email" 
            type="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="email"
            icon={Mail} 
            label="E-mail" 
            placeholder="seu@email.com" 
            required 
            value={formData.email} 
            onChange={handleInputChange}
            isGlassy={isGlassy}
          />
          
          <div className="space-y-1.5 w-full">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">
              Senha <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors z-10">
                <Lock size={17} />
              </div>
              <input 
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Sua senha secreta"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                autoComplete="new-password"
                className={`w-full rounded-2xl py-3 pl-11 pr-11 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-500 transition-all placeholder:text-slate-400/70 dark:placeholder:text-slate-500 ${
                  isGlassy
                    ? 'glassy-auth-input'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm'
                }`}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 z-10 cursor-pointer"
                title={showPassword ? "Ocultar senha" : "Mostrar senha"}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">Tipo de Clube</label>
          <div className="grid grid-cols-2 gap-2.5">
            <button 
              type="button"
              onClick={() => setClubType(ClubType.PATHFINDER)}
              className={`p-3 rounded-2xl border transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98] ${
                clubType === ClubType.PATHFINDER
                  ? 'border-[#dc371b]/60 bg-[#dc371b]/12 text-[#dc371b] dark:text-rose-300 shadow-xs'
                  : isGlassy
                    ? 'glassy-auth-input text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400'
              }`}
            >
              <Shield size={15} />
              <span className="text-xs font-black uppercase">Desbravador</span>
            </button>
            <button 
              type="button"
              onClick={() => setClubType(ClubType.ADVENTURER)}
              className={`p-3 rounded-2xl border transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98] ${
                clubType === ClubType.ADVENTURER
                  ? 'border-[#800000]/60 bg-[#800000]/12 text-[#800000] dark:text-rose-300 shadow-xs'
                  : isGlassy
                    ? 'glassy-auth-input text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400'
              }`}
            >
              <Shield size={15} />
              <span className="text-xs font-black uppercase">Aventureiro</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <InputField
            name="clubName"
            icon={MapPin}
            label="Clube"
            placeholder="Ex: Sentinelas da Verdade"
            value={formData.clubName}
            onChange={handleInputChange}
            isGlassy={isGlassy}
          />

          <div className="space-y-1.5 w-full">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">Cargo/Função</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10">
                <Briefcase size={17} />
              </div>
              <select 
                name="cargo"
                value={formData.cargo}
                onChange={handleInputChange}
                className={`w-full rounded-2xl py-3 pl-11 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-500 appearance-none text-slate-800 dark:text-slate-100 font-medium ${
                  isGlassy
                    ? 'glassy-auth-input'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm'
                }`}
              >
                <option value="" className="text-slate-400 bg-white dark:bg-slate-900">Selecione um cargo</option>
                {availableCargos.map(c => <option key={c} value={c} className="text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900">{c}</option>)}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 z-10">
                <ChevronLeft size={15} className="-rotate-90" />
              </div>
            </div>
          </div>
        </div>

        <InputField
          name="phone"
          icon={Phone}
          label="Telefone/Whatsapp"
          placeholder="(00) 00000-0000"
          value={formData.phone}
          onChange={handleInputChange}
          isGlassy={isGlassy}
        />
      </div>

      <button 
        type="button"
        onClick={handleSignup}
        disabled={isLoading}
        className={`w-full py-3.5 rounded-[20px] font-black uppercase tracking-widest text-xs active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer ${
          isGlassy
            ? 'glassy-gradient-card glass-tint-emerald bg-emerald-600 text-white border border-white/25 shadow-lg'
            : 'bg-[#004d40] text-white shadow-xl shadow-emerald-900/10'
        }`}
      >
        <span>{isLoading ? 'Cadastrando...' : 'Cadastrar'}</span>
      </button>

      <p className="text-center text-slate-500 dark:text-slate-400 text-[11px] font-medium pt-1">
        Já tem uma conta?{' '}
        <button
          type="button"
          onClick={() => handleSwitchView('LOGIN')}
          className="text-emerald-700 dark:text-emerald-400 font-black underline underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
        >
          ENTRAR AGORA
        </button>
      </p>
    </div>
  );

  const handleForgotPassword = async () => {
    const cleanEmail = loginData.email.trim().toLowerCase();
    if (!cleanEmail) {
      setError("Digite seu e-mail no campo acima antes de tocar em 'Esqueci'.");
      setResetMessage(null);
      return;
    }
    if (!isOnline) {
      const msg = "Você está sem internet. Conecte-se ao Wi-Fi ou dados móveis para redefinir sua senha.";
      setError(msg);
      requireOnlineOrWarn('Redefinir Senha', msg);
      return;
    }
    setIsLoading(true);
    setError(null);
    setResetMessage(null);
    try {
      const { error: resetErr } = await resetPasswordMultiProject(cleanEmail, window.location.origin);
      if (resetErr) throw resetErr;
      setResetMessage(`Enviamos um link de redefinição de senha para ${cleanEmail}. Verifique sua caixa de entrada e spam.`);
    } catch (err: any) {
      setError(err?.message || "Não foi possível enviar o e-mail de recuperação. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    const cleanEmail = loginData.email.trim().toLowerCase();
    const rawPassword = loginData.password;

    if (!cleanEmail || !rawPassword) {
      setError("Preencha e-mail e senha.");
      return;
    }

    if (!isOnline) {
      const msg = "Você está sem internet. Conecte-se para fazer login com sua conta, ou toque em 'Entrar sem login' para usar os recursos offline.";
      setError(msg);
      requireOnlineOrWarn('Entrar na Conta', msg, 'Você pode acessar Bíblia, Especialidades, Classes e Devocionais salvos tocando em "Entrar sem login".');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResetMessage(null);

    try {
      const { user, profile, error: authError } = await authenticateUserMultiProject(cleanEmail, rawPassword);

      if (authError || !user) {
        throw authError || new Error("Invalid login credentials");
      }

      try {
        localStorage.setItem('dbv_last_login_email', cleanEmail);
      } catch {}

      let localBackup: any = null;
      try {
        const rawBackup = localStorage.getItem(`dbv_profile_backup_${cleanEmail}`);
        if (rawBackup) localBackup = JSON.parse(rawBackup);
      } catch {}

      const isSuperAdminEmail = cleanEmail === 'ronaldosonic@gmail.com' || cleanEmail === 'dbvtudo2024@gmail.com';

      if (profile) {
        const uClub = profile.clubes === "Aventureiro" ? ClubType.ADVENTURER : ClubType.PATHFINDER;
        const uEmail = profile.email || (profile as any)['e - mail'] || user.email || cleanEmail;
        let birthDate = profile.data_nascimento || (profile as any)['data de nascimento'] || user.user_metadata?.data_nascimento || localBackup?.data_nascimento || "";
        let cargoFromFundo = "";
        let bloodType = profile.tipo_sanguineo || localBackup?.tipo_sanguineo || "";
        let rhFactor = profile.fator_rh || localBackup?.fator_rh || "";
        if (profile.fundo) {
          try {
            const pf = JSON.parse(profile.fundo);
            if (!birthDate && pf?.data_nascimento) birthDate = pf.data_nascimento;
            if (pf?.cargo) cargoFromFundo = pf.cargo;
            if (!bloodType && pf?.tipo_sanguineo) bloodType = pf.tipo_sanguineo;
            if (!rhFactor && pf?.fator_rh) rhFactor = pf.fator_rh;
          } catch {
            if (!birthDate && /^\d{4}-\d{2}-\d{2}$/.test(profile.fundo)) birthDate = profile.fundo;
          }
        }

        const profileObj = {
          name: profile.nome || user.user_metadata?.nome || localBackup?.name || cleanEmail.split('@')[0],
          email: uEmail,
          tipo: profile.clubes || localBackup?.tipo || "Desbravador",
          clube: profile.clube || profile.clube_de || (profile as any)['clube de'] || localBackup?.clube || "",
          cargo: profile.funçao || (profile as any).cargo || cargoFromFundo || user.user_metadata?.cargo || localBackup?.cargo || "",
          telefone: profile.telefone || localBackup?.telefone || "",
          avatar: profile.foto || localBackup?.avatar || "",
          cidade: profile.cidade || localBackup?.cidade || "",
          estado: profile.estado || localBackup?.estado || "",
          data_nascimento: birthDate,
          tipo_sanguineo: bloodType,
          fator_rh: rhFactor,
          isAdmin: Boolean(profile.ADM || isSuperAdminEmail || localBackup?.isAdmin)
        };

        localStorage.setItem(`dbv_tudo_global_user_profile`, JSON.stringify(profileObj));
        try {
          localStorage.setItem(`dbv_profile_backup_${cleanEmail}`, JSON.stringify(profileObj));
        } catch {}

        const rawEsp = profile.Especialidades !== undefined ? profile.Especialidades : (profile as any).especialidades;
        if (rawEsp) {
          let parsedIds: string[] = [];
          if (typeof rawEsp === 'string') {
            parsedIds = rawEsp.split(',').map((id: string) => id.trim()).filter((id: string) => id.length > 0);
          } else if (Array.isArray(rawEsp)) {
            parsedIds = rawEsp.map((id: any) => String(id).trim()).filter((id: string) => id.length > 0);
          }
          if (parsedIds.length > 0) {
            saveLocalFaixaSpecialties(parsedIds, uEmail, uClub);
          }
        }
      } else {
        // Garantir perfil salvo no localStorage mesmo se a linha na tabela Usuarios ainda não existir
        const fallbackProfileObj = {
          name: user.user_metadata?.nome || localBackup?.name || cleanEmail.split('@')[0],
          email: user.email || cleanEmail,
          tipo: localBackup?.tipo || "Desbravador",
          clube: localBackup?.clube || "",
          cargo: user.user_metadata?.cargo || localBackup?.cargo || "",
          telefone: localBackup?.telefone || "",
          avatar: localBackup?.avatar || "",
          cidade: localBackup?.cidade || "",
          estado: localBackup?.estado || "",
          data_nascimento: user.user_metadata?.data_nascimento || localBackup?.data_nascimento || "",
          tipo_sanguineo: localBackup?.tipo_sanguineo || "",
          fator_rh: localBackup?.fator_rh || "",
          isAdmin: Boolean(isSuperAdminEmail || localBackup?.isAdmin)
        };
        localStorage.setItem(`dbv_tudo_global_user_profile`, JSON.stringify(fallbackProfileObj));
        try {
          localStorage.setItem(`dbv_profile_backup_${cleanEmail}`, JSON.stringify(fallbackProfileObj));
        } catch {}
      }

      try {
        await syncUserCloudDataNow();
      } catch {}

      onLoginSuccess(false);
    } catch (err: any) {
      if (err?.message === 'Failed to fetch' || err?.name === 'AuthRetryableFetchError' || err?.message?.includes('Failed to fetch')) {
        setError("Não foi possível conectar ao servidor. Verifique sua conexão com a internet.");
      } else if (err?.message?.toLowerCase().includes('invalid login credentials') || err?.message?.toLowerCase().includes('invalid_credentials')) {
        setError("E-mail ou senha incorretos. Use o ícone de olho no campo de senha para conferir o que foi digitado ou toque em 'Esqueci' para redefinir.");
      } else {
        setError(err.message || "Erro ao entrar.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderLogin = () => (
    <div key="login-panel" className="animate-auth-to-login space-y-5">
      <div className="space-y-4">
        {error && (
          <div className="bg-red-500/10 dark:bg-red-900/30 border border-red-400/30 text-red-600 dark:text-red-300 p-3.5 rounded-2xl text-xs font-bold animate-slide-up backdrop-blur-sm">
            {error}
          </div>
        )}
        {resetMessage && (
          <div className="bg-emerald-500/10 dark:bg-emerald-900/30 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 p-3.5 rounded-2xl text-xs font-bold animate-slide-up backdrop-blur-sm">
            {resetMessage}
          </div>
        )}
        <InputField 
          icon={Mail} 
          type="email"
          inputMode="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="email"
          label="E-mail" 
          placeholder="seu@email.com" 
          value={loginData.email}
          onChange={(e: any) => setLoginData({...loginData, email: e.target.value})}
          isGlassy={isGlassy}
        />
        <div className="space-y-1.5 w-full">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Senha</label>
            <button 
              type="button"
              onClick={handleForgotPassword}
              className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest hover:underline active:scale-95 transition-all cursor-pointer"
            >
              Esqueci
            </button>
          </div>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors z-10">
              <Lock size={17} />
            </div>
            <input 
              type={showPassword ? "text" : "password"}
              placeholder="Sua senha"
              value={loginData.password}
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="current-password"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleLogin();
              }}
              className={`w-full rounded-2xl py-3 pl-11 pr-11 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-500 transition-all placeholder:text-slate-400/70 dark:placeholder:text-slate-500 ${
                isGlassy
                  ? 'glassy-auth-input'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm'
              }`}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 z-10 cursor-pointer"
              title={showPassword ? "Ocultar senha" : "Mostrar senha"}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <button 
          type="button"
          onClick={handleLogin}
          disabled={isLoading}
          className={`w-full py-3.5 rounded-[20px] font-black uppercase tracking-widest text-xs active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer ${
            isGlassy
              ? 'glassy-gradient-card glass-tint-emerald bg-emerald-600 text-white border border-white/25 shadow-lg'
              : 'bg-[#004d40] text-white shadow-xl shadow-emerald-900/10'
          }`}
        >
          <span>{isLoading ? 'Entrando...' : 'Entrar no Clube'}</span>
        </button>

        {!isOnline && (
          <div className="bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 px-3 py-2 rounded-xl text-[11px] font-bold text-center">
            Sem internet: use "Entrar sem login" abaixo para acessar o app offline.
          </div>
        )}

        <button 
          type="button"
          onClick={() => onLoginSuccess(true)}
          className={`w-full py-3 rounded-[20px] font-black uppercase text-[10px] tracking-widest active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer ${
            isGlassy
              ? 'glassy-nav-pill text-slate-600 dark:text-slate-200'
              : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <UserCircle size={16} />
          <span>Entrar sem login (Offline)</span>
        </button>
      </div>

      <div className="text-center pt-1">
        <p className="text-slate-500 dark:text-slate-400 text-[11px] font-medium">
          Ainda não é cadastrado?{' '}
          <button
            type="button"
            onClick={() => handleSwitchView('SIGNUP')}
            className="text-emerald-700 dark:text-emerald-400 font-black text-xs underline underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
          >
            CRIAR NOVA CONTA
          </button>
        </p>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-transparent transition-colors duration-500 overflow-y-auto scrollbar-hide">
      <div className="min-h-full w-full flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div
          className={`relative w-full overflow-hidden rounded-[32px] p-6 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            view === 'SIGNUP' ? 'max-w-[520px]' : 'max-w-[440px]'
          } ${
            isGlassy
              ? 'glassy-auth-card'
              : 'bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800 shadow-2xl'
          }`}
        >
          {/* Reflexo diagonal sutil e feixe luminoso ao trocar entre Login e Cadastro */}
          {isGlassy && (
            <>
              <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/18 via-transparent to-transparent dark:from-white/[0.04]"
                aria-hidden="true"
              />
              {transitionCount > 0 && (
                <div
                  key={`sweep-${transitionCount}`}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 dark:via-white/20 to-transparent animate-auth-glass-sweep z-20"
                  aria-hidden="true"
                />
              )}
            </>
          )}

          <div className="relative z-10 space-y-5">
            {/* Cabeçalho Compacto com Logo DBV Tudo */}
            <div className="flex flex-col items-center text-center">
              <div 
                onClick={handleLogoClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLogoClick();
                  }
                }}
                aria-label="Logo DBV Tudo"
                className={`relative animate-float cursor-pointer select-none group focus:outline-none transition-all duration-500 ${
                  view === 'SIGNUP' ? 'w-16 h-16 sm:w-20 sm:h-20 mb-2.5' : 'w-24 h-24 sm:w-28 sm:h-28 mb-3.5'
                }`}
              >
                <div 
                  className={`absolute inset-1 rounded-full app-logo-click-glow blur-2xl pointer-events-none transition-all duration-500 ${
                    isLogoWobbling ? 'opacity-100 scale-115' : 'opacity-0 scale-90 group-hover:opacity-60 group-hover:scale-105'
                  }`}
                />
                <div 
                  onAnimationEnd={() => setIsLogoWobbling(false)}
                  className={`w-full h-full flex items-center justify-center transform transition-transform duration-500 group-hover:scale-105 ${
                    isLogoWobbling ? 'animate-logo-wobble' : ''
                  }`}
                >
                  <img 
                    src="https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/logo%20app.PNG" 
                    draggable={false}
                    className="w-full h-full object-contain drop-shadow-xl select-none" 
                    alt="Logo" 
                  />
                </div>
              </div>
              <h1 className="text-2xl sm:text-[26px] font-black text-slate-800 dark:text-white tracking-tighter uppercase leading-none">
                DBV Tudo
              </h1>
              <p className="text-[9px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-[0.38em] mt-1.5">
                Sua Gestão Digital
              </p>
            </div>

            {/* Seletor Deslizante Vidro Fosco: Entrar | Criar Conta */}
            <div
              className={`relative grid grid-cols-2 p-1 rounded-[18px] ${
                isGlassy
                  ? 'bg-white/25 dark:bg-white/[0.04] border border-white/55 dark:border-white/12 backdrop-blur-sm'
                  : 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700'
              }`}
            >
              <div
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[14px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  view === 'SIGNUP' ? 'translate-x-full' : 'translate-x-0'
                } ${
                  isGlassy
                    ? 'bg-white/55 dark:bg-white/14 shadow-sm border border-white/70 dark:border-white/20 backdrop-blur-md'
                    : 'bg-white dark:bg-slate-700 shadow-sm'
                }`}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => handleSwitchView('LOGIN')}
                className={`relative z-10 py-2 rounded-[14px] text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                  view === 'LOGIN'
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => handleSwitchView('SIGNUP')}
                className={`relative z-10 py-2 rounded-[14px] text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                  view === 'SIGNUP'
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                Criar Conta
              </button>
            </div>

            {/* Formulário com Transição 3D + Blur */}
            <div className="overflow-hidden">
              {view === 'LOGIN' ? renderLogin() : renderSignup()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
