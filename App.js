import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef } from 'react';
import {
  StyleSheet, Text, View, ScrollView,
  TouchableOpacity, useWindowDimensions, Image, TextInput, Platform,
} from 'react-native';

// ─── Theme ───────────────────────────────────────────────────────────────────

const C = {
  bg:        '#FFFFFF',
  surface:   '#F4F7F4',
  dark:      '#0E1010',
  green:     '#1F7A3E',
  greenBright: '#22C55E',
  greenBg:   '#F0FDF4',
  greenDim:  'rgba(31,122,62,0.10)',
  text:      '#0F1010',
  mid:       '#374151',
  muted:     '#6B7280',
  border:    '#E5E7EB',
  white:     '#FFFFFF',
};

// ─── Form endpoint ────────────────────────────────────────────────────────────
const FORMSPREE_URL = 'https://formspree.io/f/xaqzwejy';

// ─── Layout ───────────────────────────────────────────────────────────────────

function useLayout() {
  const { width } = useWindowDimensions();
  return {
    isDesktop: width >= 1024,
    isTablet:  width >= 640,
    pad:       width >= 1024 ? 72 : width >= 640 ? 36 : 20,
    w:         width,
  };
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ onNav }) {
  const { isDesktop, pad } = useLayout();
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'How It Works', key: 'how-it-works' },
    { label: 'Services',     key: 'services' },
    { label: 'Why Us',       key: 'why-us' },
    { label: 'Contact',      key: 'contact' },
  ];

  return (
    <View>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: pad,
        paddingVertical: 16,
        backgroundColor: C.white,
        borderBottomWidth: 1,
        borderBottomColor: C.border,
      }}>
        <TouchableOpacity onPress={() => { onNav('home'); setOpen(false); }}>
          <Text style={{ fontSize: 22, fontWeight: '900', color: C.text, letterSpacing: -0.5 }}>
            SmartBiz<Text style={{ color: C.green }}>Ai</Text>
          </Text>
        </TouchableOpacity>

        {isDesktop ? (
          <View style={{ flexDirection: 'row', gap: 32, alignItems: 'center' }}>
            {links.map(l => (
              <TouchableOpacity key={l.key} onPress={() => onNav(l.key)}>
                <Text style={{ color: C.mid, fontSize: 15, fontWeight: '600' }}>{l.label}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => onNav('contact')}
              style={{ backgroundColor: C.green, borderRadius: 8, paddingHorizontal: 20, paddingVertical: 11 }}
            >
              <Text style={{ color: C.white, fontWeight: '800', fontSize: 15 }}>Book Free Call</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={() => setOpen(!open)} style={{ padding: 4 }}>
            <Text style={{ fontSize: 24, color: C.text, lineHeight: 26 }}>☰</Text>
          </TouchableOpacity>
        )}
      </View>

      {open && !isDesktop && (
        <View style={{
          backgroundColor: C.white,
          borderBottomWidth: 1,
          borderBottomColor: C.border,
          paddingHorizontal: pad,
          paddingBottom: 16,
        }}>
          {links.map(l => (
            <TouchableOpacity
              key={l.key}
              onPress={() => { onNav(l.key); setOpen(false); }}
              style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border }}
            >
              <Text style={{ color: C.text, fontSize: 16, fontWeight: '600' }}>{l.label}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            onPress={() => { onNav('contact'); setOpen(false); }}
            style={{ backgroundColor: C.green, borderRadius: 9, paddingVertical: 14, alignItems: 'center', marginTop: 14 }}
          >
            <Text style={{ color: C.white, fontWeight: '800', fontSize: 15 }}>Book Free Call</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onNav }) {
  const { isDesktop, isTablet, pad, w } = useLayout();
  const green = '#0b3127';
  const compactButton = w < 350 || (isTablet && w < 700);
  const heading = {
    fontSize: isDesktop ? 50 : isTablet ? 34 : Math.min(30, w * 0.066),
    lineHeight: isDesktop ? 60 : isTablet ? 42 : Math.min(37, w * 0.084),
    fontWeight: '900',
    letterSpacing: -0.8,
  };

  return (
    <View style={{
      backgroundColor: green,
      minHeight: isDesktop ? 540 : isTablet ? 400 : undefined,
      paddingTop: isDesktop ? 49 : isTablet ? 32 : 0,
      paddingBottom: isDesktop ? 45 : 24,
      paddingLeft: pad,
      paddingRight: isTablet ? '49%' : pad,
    }}>
      <Image
        source={require('./assets/hero_mod.png')}
        resizeMode="cover"
        style={{
          position: 'absolute', top: 0, right: 0,
          width: '49%', height: isTablet ? '100%' : w * 0.52,
          ...(Platform.OS === 'web' && { clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0 100%)' }),
        }}
      />
      <View style={{
        justifyContent: 'center',
        minHeight: isTablet ? undefined : w * 0.52,
        width: isTablet ? '100%' : '52%',
      }}>
        <Text style={[heading, { color: C.white }]}>
          Your Business{'\n'}Already Works.
        </Text>
        <Text style={[heading, { color: '#87e7a2' }]}>
          We Help It{'\n'}Move Faster.
        </Text>
      </View>
      <Text style={{
        color: '#deebe5',
        marginTop: isDesktop ? 14 : 16,
        marginRight: isDesktop ? 32 : isTablet ? 16 : 0,
        marginBottom: isDesktop ? 28 : 20,
        fontSize: isDesktop ? 15 : 14,
        lineHeight: isDesktop ? 26 : 21,
      }}>
          From lead response to scheduling, customer follow-up, and internal admin—
          we build practical AI systems that save your team time, reduce repetitive work,
          and keep your business moving.
      </Text>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => onNav('contact')}
        style={{
          marginTop: 'auto', width: '100%', maxWidth: isTablet ? 360 : undefined,
          flexDirection: 'row', alignItems: 'center', gap: isDesktop ? 12 : compactButton ? 5 : 8,
          borderRadius: 10, backgroundColor: C.white,
          paddingHorizontal: isDesktop ? 22 : compactButton ? 9 : 12, paddingVertical: isDesktop ? 16 : 13,
        }}
      >
        {Platform.OS === 'web' ? (
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke={green} strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M3 10H21 M7 3V7 M17 3V7 M9 15L11 17L15 13" />
          </svg>
        ) : <Text>📅</Text>}
        <View style={{ flex: 1 }}>
          <Text style={{ color: green, fontWeight: '900', fontSize: isDesktop ? 16 : compactButton ? 13 : 14 }}>
            Let's Talk About Your Business
          </Text>
          <Text style={{ color: '#386a56', fontSize: isDesktop ? 13 : 12 }}>
            Book a Free 5-Minute Call
          </Text>
        </View>
        <Text style={{ color: green, fontSize: 24 }}>→</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Where Businesses Lose Time ───────────────────────────────────────────────

// icon_reel.png: 1536×1024, 3 cols × 2 rows, each cell 512×512
function SpriteIcon({ col, row, size }) {
  const cell = 512, scale = size / cell;
  return (
    <View style={{ width: size, height: size, overflow: 'hidden' }}>
      <Image
        source={require('./assets/icon_reel.png')}
        style={{
          width: 1536 * scale,
          height: 1024 * scale,
          marginLeft: -(col * cell * scale),
          marginTop: -(row * cell * scale),
        }}
        resizeMode="stretch"
      />
    </View>
  );
}

const PAIN_POINTS = [
  { col: 0, row: 0, label: 'Leads go\nunanswered' },
  { col: 0, row: 1, label: 'Manual\nscheduling' },
  { col: 1, row: 0, label: 'Follow-ups\nfall through\nthe cracks' },
  { col: 1, row: 1, label: 'Repetitive\nadmin work' },
  { col: 2, row: 1, label: 'Important\ntasks get\ndelayed' },
];

function LoseTimeSection() {
  const { isDesktop, pad, w } = useLayout();
  const maxW = isDesktop ? w * 0.8 : w - pad * 2;
  return (
    <View style={{ backgroundColor: C.surface, paddingVertical: isDesktop ? 52 : 14, alignItems: 'center' }}>
      <View style={{ width: maxW }}>
        <Text style={{
          color: C.text,
          fontSize: isDesktop ? 30 : 17,
          fontWeight: '900',
          textAlign: 'center',
          marginBottom: isDesktop ? 36 : 10,
          letterSpacing: -0.3,
        }}>
          Where Small Businesses Lose Time
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: isDesktop ? 12 : 4 }}>
          {PAIN_POINTS.map((p, i) => (
            <View key={i} style={{
              flex: 1,
              alignItems: 'center',
              paddingHorizontal: isDesktop ? 8 : 2,
              paddingVertical: isDesktop ? 16 : 8,
              borderWidth: 1,
              borderColor: C.border,
              borderRadius: isDesktop ? 14 : 8,
              backgroundColor: C.white,
              overflow: 'hidden',
            }}>
              <View style={{ height: isDesktop ? 120 : 72, justifyContent: 'flex-end', alignItems: 'center', marginBottom: isDesktop ? 8 : 6 }}>
                <SpriteIcon col={p.col} row={p.row} size={isDesktop ? 110 : 60} />
              </View>
              <Text style={{
                color: C.mid,
                fontSize: isDesktop ? 13 : 10,
                fontWeight: '600',
                textAlign: 'center',
                lineHeight: 15,
              }}>
                {p.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

const STEPS = [
  { n: '1', title: 'We Meet',       body: 'You tell us how your business works today.' },
  { n: '2', title: 'We Listen',     body: 'We learn your processes and find the friction.' },
  { n: '3', title: 'We Build',      body: 'We design and build only what makes sense.' },
  { n: '4', title: 'You Save Time', body: 'Your team is faster, follow-up improves, and things run smoother.' },
];

function HowItWorksSection() {
  const { isDesktop, pad, w } = useLayout();
  const maxW = isDesktop ? w * 0.8 : w - pad * 2;
  return (
    <View style={{ backgroundColor: C.white, paddingVertical: isDesktop ? 56 : 14, alignItems: 'center' }}>
      <View style={{ width: maxW }}>
      <Text style={{
        color: C.text,
        fontSize: isDesktop ? 30 : 17,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: isDesktop ? 40 : 12,
        letterSpacing: -0.3,
      }}>
        How It Works
      </Text>

      <View style={{ flexDirection: 'row', alignItems: 'flex-start', width: maxW }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={i}>
            <View style={{ flex: 1, alignItems: 'center', paddingHorizontal: isDesktop ? 8 : 4 }}>
              <View style={{
                width: isDesktop ? 72 : 58,
                height: isDesktop ? 72 : 58,
                borderRadius: isDesktop ? 36 : 29,
                backgroundColor: C.green,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}>
                <Text style={{ color: C.white, fontWeight: '900', fontSize: isDesktop ? 28 : 22 }}>
                  {s.n}
                </Text>
              </View>
              <Text style={{
                color: C.text,
                fontSize: isDesktop ? 15 : 12,
                fontWeight: '800',
                textAlign: 'center',
                marginBottom: 6,
              }}>
                {s.title}
              </Text>
              <Text style={{
                color: C.muted,
                fontSize: isDesktop ? 13 : 10,
                textAlign: 'center',
                lineHeight: isDesktop ? 20 : 15,
              }}>
                {s.body}
              </Text>
            </View>

            {i < STEPS.length - 1 && (
              <View style={{ paddingTop: isDesktop ? 26 : 20, paddingHorizontal: isDesktop ? 4 : 1 }}>
                <Text style={{ color: C.green, fontSize: isDesktop ? 20 : 10, fontWeight: '900' }}>→</Text>
              </View>
            )}
          </React.Fragment>
        ))}
      </View>
      </View>
    </View>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

const PRICING = [
  {
    name:  'Setup',
    sub:   'One-Time',
    icon:  require('./assets/emblem-setup.png'),
    desc:  'Discovery, planning, and system setup.',
  },
  {
    name:  'Bronze',
    sub:   'Essential',
    icon:  require('./assets/emblem-bronze.png'),
    desc:  'Core automations for lead response and follow-up.',
  },
  {
    name:     'Silver',
    sub:      'Growth',
    icon:     require('./assets/emblem-silver.png'),
    desc:     'Multi-channel automation and scheduling.',
    featured: true,
  },
  {
    name:  'Gold',
    sub:   'Advanced',
    icon:  require('./assets/emblem-gold.png'),
    desc:  'Advanced systems, integrations, and ongoing optimization.',
  },
];

function PricingSection() {
  const { isDesktop, isTablet, pad } = useLayout();
  const size = isDesktop ? 86 : 58;
  const divider = { width: isDesktop ? 32 : 14, height: 1, backgroundColor: '#a8afb4' };
  return (
    <View style={{ backgroundColor: C.dark, paddingHorizontal: isDesktop ? pad : 10, paddingVertical: isDesktop ? 56 : 16 }}>
      <Text style={{
        color: C.white,
        fontSize: isDesktop ? 30 : 15,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: 3,
        letterSpacing: -0.3,
      }}>
        Simple. Transparent. Results-Driven.
      </Text>
      <Text style={{ color: 'rgba(255,255,255,0.45)', fontSize: isDesktop ? 13 : 10, textAlign: 'center', marginBottom: isDesktop ? 32 : 22 }}>
        All engagements begin with a one-time setup.
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: isTablet ? 12 : 10, rowGap: 20 }}>
        {PRICING.map(p => (
          <View key={p.name} style={{
            flexBasis: isTablet ? '22%' : '46%',
            flexGrow: 1,
            backgroundColor: C.white,
            borderRadius: 16,
            paddingHorizontal: isDesktop ? 16 : 8,
            paddingTop: isDesktop ? 23 : 17,
            paddingBottom: isDesktop ? 22 : 16,
            alignItems: 'center',
            gap: isDesktop ? 6 : 4,
            borderWidth: 1,
            borderColor: p.featured ? C.greenBright : C.white,
            ...(Platform.OS === 'web' && {
              backgroundImage: 'linear-gradient(#fff, #f4f5f6)',
              boxShadow: p.featured ? '0 0 0 2px #23b45b, 0 0 15px #22c55e55' : 'none',
            }),
          }}>
            {p.featured && (
              <View style={{
                position: 'absolute', top: -10, backgroundColor: C.green,
                borderRadius: 999, paddingHorizontal: 12, paddingVertical: 2,
              }}>
                <Text style={{ color: C.white, fontSize: 11, fontWeight: '900' }}>POPULAR</Text>
              </View>
            )}
            <Image source={p.icon} style={{ width: size, height: size, borderRadius: size / 2, marginBottom: 4 }} />
            <Text style={{ color: C.text, fontSize: isDesktop ? 23 : 18, fontWeight: '900' }}>{p.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: isDesktop ? 10 : 6 }}>
              <View style={divider} />
              <Text style={{ color: '#515867', fontSize: isDesktop ? 15 : 13, fontWeight: '600' }}>{p.sub}</Text>
              <View style={divider} />
            </View>
            <Text style={{ color: '#4d5766', fontSize: isDesktop ? 15 : 13, textAlign: 'center', lineHeight: isDesktop ? 21 : 18 }}>
              {p.desc}
            </Text>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20 }}>
        <View style={{
          width: 18, height: 18, borderRadius: 9,
          backgroundColor: C.green,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ color: C.white, fontSize: 10, fontWeight: '900' }}>✓</Text>
        </View>
        <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>Month-to-month. Cancel anytime.</Text>
      </View>
    </View>
  );
}

// ─── Why Us ───────────────────────────────────────────────────────────────────

const WHY = [
  { icon: '👥', title: 'Small & Family-Oriented', body: 'We care about our clients and treat your business like our own.' },
  { icon: '⚡', title: 'Nimble & Adaptable',      body: 'What we lack in size, we make up for with speed and agility.' },
  { icon: '🎯', title: 'Results-Driven',           body: 'We focus on what actually moves the needle.' },
];

function WhySection() {
  const { isDesktop, pad } = useLayout();
  return (
    <View style={{ backgroundColor: C.surface, paddingHorizontal: isDesktop ? pad : 12, paddingVertical: isDesktop ? 56 : 16 }}>
      <Text style={{
        color: C.text,
        fontSize: isDesktop ? 30 : 17,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: isDesktop ? 36 : 12,
        letterSpacing: -0.3,
      }}>
        Why <Text style={{ color: C.green }}>SmartBizAi</Text>?
      </Text>

      {/* Always 3-across, even on mobile */}
      <View style={{ flexDirection: 'row', gap: isDesktop ? 16 : 6 }}>
        {WHY.map((w, i) => (
          <View key={i} style={{
            flex: 1,
            alignItems: 'center',
            paddingHorizontal: isDesktop ? 20 : 4,
            gap: isDesktop ? 10 : 5,
          }}>
            <Text style={{ fontSize: isDesktop ? 42 : 26 }}>{w.icon}</Text>
            <Text style={{
              color: C.text,
              fontSize: isDesktop ? 16 : 11,
              fontWeight: '800',
              textAlign: 'center',
            }}>
              {w.title}
            </Text>
            <Text style={{
              color: C.muted,
              fontSize: isDesktop ? 14 : 10,
              textAlign: 'center',
              lineHeight: isDesktop ? 22 : 14,
            }}>
              {w.body}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const { isDesktop, pad } = useLayout();
  const [form, setForm]     = useState({ name: '', business: '', contact: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');

  async function handleSubmit() {
    if (!form.contact.trim()) {
      setFormError('Please enter a phone number or email so we can reach you.');
      return;
    }
    setFormError('');
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:     form.name     || '(not provided)',
          business: form.business || '(not provided)',
          contact:  form.contact,
          message:  form.message  || '(not provided)',
          _subject: 'Free Call Request — SmartBizAi',
        }),
      });
      if (res.ok) {
        setStatus('success');
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus('error');
        setFormError(data?.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setFormError('Network error. Please try again.');
    }
  }

  return (
    <View style={{ backgroundColor: C.white, paddingHorizontal: pad, paddingVertical: 56 }}>
      <Text style={{
        color: C.text,
        fontSize: isDesktop ? 30 : 24,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: 8,
        letterSpacing: -0.3,
      }}>
        Let's Talk About Your Business
      </Text>
      <Text style={{
        color: C.muted, fontSize: 15, textAlign: 'center',
        lineHeight: 24, marginBottom: 32, maxWidth: 480, alignSelf: 'center',
      }}>
        No pressure. No tech jargon. Just a quick conversation about what's working,
        what's not, and whether we can help.
      </Text>

      <View style={{ maxWidth: 520, alignSelf: 'center', width: '100%', gap: 12 }}>
        {status === 'success' ? (
          <View style={{
            backgroundColor: C.greenBg,
            borderWidth: 1.5,
            borderColor: C.green,
            borderRadius: 12,
            padding: 28,
            alignItems: 'center',
            gap: 8,
          }}>
            <Text style={{ color: C.green, fontSize: 20, fontWeight: '900' }}>Request Sent!</Text>
            <Text style={{ color: C.mid, fontSize: 15, textAlign: 'center', lineHeight: 24 }}>
              We received your message and will be in touch shortly.
            </Text>
          </View>
        ) : (
          <>
            {[
              { key: 'name',     placeholder: 'Your name' },
              { key: 'business', placeholder: 'Business name' },
              { key: 'contact',  placeholder: 'Phone or email *' },
            ].map(f => (
              <TextInput
                key={f.key}
                placeholder={f.placeholder}
                placeholderTextColor={C.muted}
                value={form[f.key]}
                onChangeText={v => setForm(p => ({ ...p, [f.key]: v }))}
                style={{
                  borderWidth: 1.5,
                  borderColor: C.border,
                  borderRadius: 10,
                  padding: 14,
                  fontSize: 15,
                  color: C.text,
                  backgroundColor: C.white,
                }}
              />
            ))}
            <TextInput
              placeholder="Briefly describe what feels slow or repetitive."
              placeholderTextColor={C.muted}
              value={form.message}
              onChangeText={v => setForm(p => ({ ...p, message: v }))}
              multiline
              numberOfLines={4}
              style={{
                borderWidth: 1.5,
                borderColor: C.border,
                borderRadius: 10,
                padding: 14,
                fontSize: 15,
                color: C.text,
                backgroundColor: C.white,
                minHeight: 110,
                textAlignVertical: 'top',
              }}
            />
            {!!formError && (
              <Text style={{ color: '#DC2626', fontSize: 13 }}>{formError}</Text>
            )}
            <TouchableOpacity
              onPress={handleSubmit}
              style={{
                backgroundColor: C.green,
                borderRadius: 10,
                paddingVertical: 16,
                alignItems: 'center',
                marginTop: 4,
              }}
            >
              <Text style={{ color: C.white, fontWeight: '900', fontSize: 16 }}>
                {status === 'sending' ? 'Sending…' : 'Book a Free 5-Minute Call'}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const { pad } = useLayout();
  return (
    <View style={{
      backgroundColor: C.dark,
      paddingHorizontal: pad,
      paddingVertical: 24,
      borderTopWidth: 1,
      borderTopColor: 'rgba(255,255,255,0.07)',
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8,
    }}>
      <Text style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>© 2026 SmartBizAi</Text>
      <Text style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>Practical AI systems for small business.</Text>
    </View>
  );
}

// ─── Sticky bottom bar ────────────────────────────────────────────────────────

function StickyBar({ onNav }) {
  return (
    <TouchableOpacity
      onPress={() => onNav('contact')}
      style={{
        backgroundColor: C.dark,
        paddingVertical: 16,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <Text style={{ color: C.white, fontWeight: '700', fontSize: 15 }}>
        Let's Talk About Your Business
      </Text>
      <Text style={{ color: C.green, fontSize: 18, fontWeight: '900' }}>→</Text>
    </TouchableOpacity>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const { width } = useWindowDimensions();
  const scrollViewRef  = useRef(null);
  const contactOffsetY = useRef(0);

  function handleNav(key) {
    if (['contact', 'how-it-works', 'services', 'why-us'].includes(key)) {
      scrollViewRef.current?.scrollTo({ y: contactOffsetY.current, animated: true });
    }
  }

  return (
    <View style={[styles.root, { width, overflow: 'hidden' }]}>
      <StatusBar style="dark" />
      <Navbar onNav={handleNav} />
      <ScrollView ref={scrollViewRef} style={{ flex: 1, width }} showsVerticalScrollIndicator={false} contentContainerStyle={{ width, overflow: 'hidden' }}>
        <Hero onNav={handleNav} />
        <LoseTimeSection />
        <HowItWorksSection />
        <PricingSection />
        <WhySection />
        <View onLayout={e => { contactOffsetY.current = e.nativeEvent.layout.y; }}>
          <ContactSection />
        </View>
        <Footer />
      </ScrollView>
      <StickyBar onNav={handleNav} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
});
