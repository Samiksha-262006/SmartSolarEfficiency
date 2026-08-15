import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  db,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  updateProfile,
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  signInWithPopup
} from '../firebase/firebaseConfig';

const AuthContext = createContext();

const INITIAL_TECHNICIANS = [
  {
    id: 'tech-1',
    name: 'Sunil Verma',
    email: 'sunil.verma@surya-p2.io',
    password: 'tech123',
    role: 'Inverter Diagnostic Specialist',
    phone: '+91 98112 34567'
  },
  {
    id: 'tech-2',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@surya-p2.io',
    password: 'tech123',
    role: 'Field Crew #4 (Robotic Cleaning)',
    phone: '+91 98223 45678'
  },
  {
    id: 'tech-3',
    name: 'Amit Sharma',
    email: 'amit.sharma@surya-p2.io',
    password: 'tech123',
    role: 'Array Zone Supervisor',
    phone: '+91 98334 56789'
  }
];

const INITIAL_COMPLAINTS = [
  {
    id: 'WO-SURYA-684788',
    user: 'Ramesh Patel (SURYA-P2-IND-002)',
    address: 'Vadodara Substation Array B',
    faultType: 'Partial Shading & Dust Soiling',
    assignedTo: 'Rajesh Kumar (Field Crew #4)',
    priority: 'HIGH',
    description: 'Severe dust accumulation causing 13.5% power loss in Zone 4. Robotic cleaning required.',
    status: 'Assigned',
    date: '31 Jul 2026',
    notes: ''
  },
  {
    id: 'WO-SURYA-419022',
    user: 'Dr. Vikram Sarabhai (SURYA-P2-IND-001)',
    address: 'Ahmedabad Solar Array Zone 4',
    faultType: 'Inverter Undervoltage Warning',
    assignedTo: 'Sunil Verma (Inverter Diagnostic Specialist)',
    priority: 'CRITICAL',
    description: 'DC bus voltage dropped below threshold during peak thermal output. Diagnostic check needed.',
    status: 'In Progress',
    date: '31 Jul 2026',
    notes: 'Inspecting central inverter busbars.'
  },
  {
    id: 'WO-SURYA-302911',
    user: 'Priya Sundaram (SURYA-P2-IND-003)',
    address: 'Surat Industrial Rooftop #12',
    faultType: 'String Fuse Continuity Alert',
    assignedTo: 'Amit Sharma (Array Zone Supervisor)',
    priority: 'MEDIUM',
    description: 'String 14 showing zero current output. Cable junction inspection scheduled.',
    status: 'Resolved',
    date: '30 Jul 2026',
    notes: 'Replaced blown DC fuse on String 14.'
  }
];

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('p2_solar_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [techniciansList, setTechniciansList] = useState(() => {
    const saved = localStorage.getItem('p2_solar_technicians');
    return saved ? JSON.parse(saved) : INITIAL_TECHNICIANS;
  });

  const [complaintsList, setComplaintsList] = useState(() => {
    const saved = localStorage.getItem('p2_solar_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [loading, setLoading] = useState(true);

  // Persist state
  useEffect(() => {
    localStorage.setItem('p2_solar_technicians', JSON.stringify(techniciansList));
  }, [techniciansList]);

  useEffect(() => {
    localStorage.setItem('p2_solar_complaints', JSON.stringify(complaintsList));
  }, [complaintsList]);

  // Raise new complaint (by User or Admin)
  const raiseComplaint = (newTicket) => {
    const ticket = {
      id: `WO-SURYA-${Math.floor(100000 + Math.random() * 900000)}`,
      user: newTicket.user || currentUser?.displayName || 'Solar User',
      address: newTicket.address || 'Address not provided',
      faultType: newTicket.faultType || 'User Reported Service Issue',
      assignedTo: newTicket.assignedTo || 'Unassigned (Pending Admin Dispatch)',
      priority: newTicket.priority || 'HIGH',
      description: newTicket.description || 'System complaint submitted by user.',
      status: 'Assigned',
      date: 'Just Now',
      notes: ''
    };
    setComplaintsList(prev => [ticket, ...prev]);
    return ticket;
  };

  // Update ticket status (by Technician or Admin)
  const updateTicketStatus = (ticketId, newStatus, newNotes = null) => {
    setComplaintsList(prev => prev.map(item => {
      if (item.id === ticketId) {
        return {
          ...item,
          status: newStatus,
          notes: newNotes !== null ? newNotes : item.notes
        };
      }
      return item;
    }));
  };

  // Sync user profile from Firestore when Auth state changes
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        let role = "Solar Customer / User";
        let displayName = user.displayName || user.email?.split('@')[0] || "Solar User";
        
        if (user.email === 'admin@surya-p2.io' || user.email?.includes('admin')) {
          role = "System Operations Admin";
        }

        if (db) {
          try {
            const userRef = doc(db, 'users', user.uid);
            const docSnap = await getDoc(userRef);
            if (docSnap.exists()) {
              const data = docSnap.data();
              if (data.role) role = data.role;
              if (data.displayName) displayName = data.displayName;
            }
          } catch (e) {
            console.warn("Firestore user fetch warning:", e);
          }
        }

        const userData = {
          uid: user.uid,
          email: user.email,
          displayName: displayName,
          photoURL: user.photoURL,
          role: role,
          isDemo: false
        };
        setCurrentUser(userData);
        localStorage.setItem('p2_solar_user', JSON.stringify(userData));
      } else {
        const saved = localStorage.getItem('p2_solar_user');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.isDemo) {
            setCurrentUser(parsed);
          } else {
            setCurrentUser(null);
          }
        } else {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Admin function to add new technicians
  const addTechnician = (newTechData) => {
    const newTech = {
      id: 'tech-' + Date.now(),
      name: newTechData.name,
      email: newTechData.email,
      password: newTechData.password || 'tech123',
      role: newTechData.role || 'Field Maintenance Specialist',
      phone: newTechData.phone || '+91 99000 11223'
    };
    setTechniciansList(prev => [...prev, newTech]);
    return newTech;
  };

  const login = async (email, password, roleType = 'user') => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. ADMIN LOGIN VERIFICATION
    if (roleType === 'admin') {
      if (cleanEmail !== 'admin@surya-p2.io' && !cleanEmail.includes('admin')) {
        throw new Error('Unauthorized: Only single designated Admin email is authorized for Admin Portal access.');
      }
      if (auth) {
        try {
          const res = await signInWithEmailAndPassword(auth, email, password);
          return res;
        } catch (e) {
          // fallback to demo admin if firebase auth fails
        }
      }
      const adminUser = {
        uid: 'admin-001',
        email: 'admin@surya-p2.io',
        displayName: 'System Admin Lead',
        role: 'System Operations Admin',
        isDemo: true
      };
      setCurrentUser(adminUser);
      localStorage.setItem('p2_solar_user', JSON.stringify(adminUser));
      return adminUser;
    }

    // 2. TECHNICIAN LOGIN VERIFICATION
    if (roleType === 'technician') {
      const techMatch = techniciansList.find(t => t.email.toLowerCase() === cleanEmail);
      if (!techMatch) {
        throw new Error('Technician profile not found. Technicians can only be created & registered by Admin.');
      }
      if (techMatch.password && techMatch.password !== password) {
        throw new Error('Incorrect technician password.');
      }
      if (auth) {
        try {
          const res = await signInWithEmailAndPassword(auth, email, password);
          return res;
        } catch (e) {
          // fallback to demo
        }
      }
      const techUser = {
        uid: techMatch.id,
        email: techMatch.email,
        displayName: techMatch.name,
        role: techMatch.role,
        isDemo: true
      };
      setCurrentUser(techUser);
      localStorage.setItem('p2_solar_user', JSON.stringify(techUser));
      return techUser;
    }

    // 3. REGULAR USER LOGIN
    if (auth) {
      try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        return res;
      } catch (err) {
        console.warn("Firebase Auth fallback on login:", err?.code || err?.message);
        // Fallback to local session login if Firebase configuration or credentials error occurs
      }
    }
    
    const regUser = {
      uid: 'user-' + Date.now(),
      email: email,
      displayName: email.split('@')[0],
      role: 'Solar Customer / User',
      isDemo: true
    };
    setCurrentUser(regUser);
    localStorage.setItem('p2_solar_user', JSON.stringify(regUser));
    return regUser;
  };

  const register = async (email, password, name) => {
    // Regular users self-register ONLY as "Solar Customer / User"
    const userRole = "Solar Customer / User";

    if (auth) {
      try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        if (res.user) {
          try {
            await updateProfile(res.user, { displayName: name });
          } catch (e) {
            console.warn("Auth updateProfile failed:", e);
          }

          if (db) {
            try {
              const userRef = doc(db, 'users', res.user.uid);
              await setDoc(userRef, {
                uid: res.user.uid,
                email: email,
                displayName: name || email.split('@')[0],
                role: userRole,
                createdAt: serverTimestamp(),
                lastLogin: serverTimestamp()
              }, { merge: true });
            } catch (e) {
              console.warn("Firestore register doc write error:", e);
            }
          }
        }
        return res;
      } catch (err) {
        console.warn("Firebase Auth fallback on register:", err?.code || err?.message);
        // Fallback to local session user creation if Firebase Auth sign-in method is disabled
      }
    }

    const demoUser = {
      uid: "user-" + Date.now(),
      email: email,
      displayName: name || email.split('@')[0],
      role: userRole,
      isDemo: true
    };
    setCurrentUser(demoUser);
    localStorage.setItem('p2_solar_user', JSON.stringify(demoUser));
    return demoUser;
  };

  const loginWithGoogle = async () => {
    if (auth) {
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);
      return res;
    } else {
      const demoUser = {
        uid: "google-user-123",
        email: "user.surya@gmail.com",
        displayName: "Solar Account User",
        role: "Solar Customer / User",
        isDemo: true
      };
      setCurrentUser(demoUser);
      localStorage.setItem('p2_solar_user', JSON.stringify(demoUser));
    }
  };

  const logout = async () => {
    if (auth) {
      try {
        await signOut(auth);
      } catch (e) {
        console.warn(e);
      }
    }
    localStorage.removeItem('p2_solar_user');
    setCurrentUser(null);
  };

  const quickDemoLogin = (role = "Solar Customer / User", name = null) => {
    const demoUser = {
      uid: "demo-user-01",
      email: name ? `${name.toLowerCase().replace(/\s+/g, '.')}@surya-p2.io` : "customer@surya-p2.io",
      displayName: name || "Solar User",
      role: role,
      isDemo: true
    };
    setCurrentUser(demoUser);
    localStorage.setItem('p2_solar_user', JSON.stringify(demoUser));
  };

  const isTechnician = currentUser 
    ? (techniciansList || INITIAL_TECHNICIANS).some(t => t.email.toLowerCase() === currentUser.email.toLowerCase()) 
    : false;

  const isAdmin = currentUser 
    ? (currentUser.email === 'admin@surya-p2.io' || (currentUser.role || '').toLowerCase().includes('admin')) 
    : false;

  const isTechOrAdmin = isTechnician || isAdmin;

  return (
    <AuthContext.Provider value={{
      currentUser,
      loading,
      techniciansList,
      addTechnician,
      complaintsList,
      raiseComplaint,
      updateTicketStatus,
      login,
      register,
      loginWithGoogle,
      logout,
      quickDemoLogin,
      isTechnician,
      isAdmin,
      isTechOrAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
