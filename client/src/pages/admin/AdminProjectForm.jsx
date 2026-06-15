import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { FiSave, FiArrowLeft, FiPlus, FiTrash2 } from 'react-icons/fi'
import { projectService } from '../../services/projectService'

const CITIES = ['Pune','Mumbai','Hyderabad','Bengaluru','Delhi','Noida','Gurugram','Ahmedabad','Chennai','Nashik']
const STATUSES = ['Ready To Move','Under Construction','New Launch','Upcoming']
const BHK_OPTIONS = ['1 BHK','2 BHK','3 BHK','4 BHK','5 BHK','Villa','Penthouse','Duplex','Studio']
const ALL_AMENITIES = [
  'Clubhouse','Swimming Pool','Gymnasium','Indoor Games Room','Jogging Track',
  'Cycling Track',"Kids' Play Area",'Landscaped Garden','CCTV Security',
  'EV Charging Stations','Solar Power','Smart Home Features','Power Backup',
  'Visitor Parking','Rainwater Harvesting','Amphitheatre','Yoga Deck',
  'Senior Citizen Zone','Co-working Space','Rooftop Garden',
]
const EMPTY = {
  title:'', slug:'', shortDescription:'', description:'',
  location:'', city:'Pune', state:'Maharashtra', pincode:'',
  latitude:'', longitude:'', reraNumber:'',
  price:'', priceMin:'', priceMax:'',
  bhkTypes:[], area:'', areaMin:'', areaMax:'',
  status:'Under Construction', possessionDate:'',
  totalUnits:'', totalTowers:'', totalFloors:'', landArea:'',
  heroImage:'', images:[''],
  videoUrl:'', brochureUrl:'',
  amenities:[], highlights:[''],
  configuration:[{ bhk:'', area:'', price:'' }],
  nearbyLandmarks:[{ name:'', distance:'', type:'' }],
  isFeatured:false, isActive:true,
}

const inp = { border:'2px solid #e9ecef', borderRadius:10, padding:'10px 14px', fontSize:'0.9rem', width:'100%', outline:'none', fontFamily:'Poppins,sans-serif', background:'white' }
const Section = ({ title, children }) => (
  <div style={{ background:'white', borderRadius:16, padding:28, boxShadow:'0 4px 20px rgba(0,0,0,0.07)', marginBottom:24 }}>
    <h5 style={{ fontFamily:'Playfair Display', fontWeight:700, color:'#0B132B', marginBottom:20, paddingBottom:12, borderBottom:'2px solid #f0f0f0' }}>{title}</h5>
    {children}
  </div>
)
const Field = ({ label, req, children }) => (
  <div className="mb-3">
    <label style={{ fontWeight:600, fontSize:'0.85rem', color:'#374151', marginBottom:6, display:'block' }}>
      {label}{req && <span style={{ color:'#dc3545' }}> *</span>}
    </label>
    {children}
  </div>
)

const AdminProjectForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(isEdit)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [tab, setTab] = useState('basic')

  useEffect(() => {
    if (!isEdit) return
    projectService.getById(id)
      .then(({ data }) => {
        const p = data.project
        setForm({ ...EMPTY, ...p,
          images: p.images?.length ? p.images : [''],
          highlights: p.highlights?.length ? p.highlights : [''],
          configuration: p.configuration?.length ? p.configuration : [{ bhk:'', area:'', price:'' }],
          nearbyLandmarks: p.nearbyLandmarks?.length ? p.nearbyLandmarks : [{ name:'', distance:'', type:'' }],
        })
      })
      .catch(() => setError('Failed to load project'))
      .finally(() => setFetching(false))
  }, [id, isEdit])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const arrSet = (k, i, v) => setForm(f => { const a=[...f[k]]; a[i]=v; return { ...f, [k]:a } })
  const arrAdd = (k, e) => setForm(f => ({ ...f, [k]:[...f[k], e] }))
  const arrDel = (k, i) => setForm(f => ({ ...f, [k]:f[k].filter((_,j)=>j!==i) }))
  const objSet = (k, i, field, v) => setForm(f => { const a=[...f[k]]; a[i]={...a[i],[field]:v}; return {...f,[k]:a} })
  const toggleBhk = (b) => set('bhkTypes', form.bhkTypes.includes(b) ? form.bhkTypes.filter(x=>x!==b) : [...form.bhkTypes, b])
  const toggleAmenity = (a) => set('amenities', form.amenities.includes(a) ? form.amenities.filter(x=>x!==a) : [...form.amenities, a])

  const handleTitle = (v) => {
    const slug = v.toLowerCase().replace(/[^a-z0-9 -]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-')
    setForm(f => ({ ...f, title:v, slug }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setSuccess(''); setLoading(true)
    try {
      const payload = { ...form,
        images: form.images.filter(Boolean),
        highlights: form.highlights.filter(Boolean),
        configuration: form.configuration.filter(c=>c.bhk),
        nearbyLandmarks: form.nearbyLandmarks.filter(l=>l.name),
        priceMin: Number(form.priceMin)||0, priceMax: Number(form.priceMax)||0,
        areaMin: Number(form.areaMin)||0, areaMax: Number(form.areaMax)||0,
        totalUnits: Number(form.totalUnits)||0, totalTowers: Number(form.totalTowers)||0,
        totalFloors: Number(form.totalFloors)||0,
        latitude: Number(form.latitude)||0, longitude: Number(form.longitude)||0,
      }
      if (isEdit) { await projectService.update(id, payload); setSuccess('Project updated!') }
      else { await projectService.create(payload); setSuccess('Project created!'); setTimeout(()=>navigate('/admin/projects'),1500) }
    } catch (err) { setError(err.response?.data?.message || 'Failed to save project.') }
    finally { setLoading(false) }
  }

  if (fetching) return <div className="row g-4">{[...Array(4)].map((_,i)=><div key={i} className="col-12"><div className="skeleton" style={{height:100,borderRadius:16}}/></div>)}</div>

  const TABS = [['basic','1. Basic'],['details','2. Details'],['media','3. Images'],['amenity','4. Amenities'],['config','5. Config']]

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <Link to="/admin/projects" style={{ color:'#D4AF37', textDecoration:'none', fontSize:'0.9rem', display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
            <FiArrowLeft size={14}/> Back to Projects
          </Link>
          <h2 style={{ fontFamily:'Playfair Display', fontWeight:700, color:'#0B132B', marginBottom:0 }}>
            {isEdit ? 'Edit Project' : 'Add New Project'}
          </h2>
        </div>
        <button type="submit" form="proj-form" disabled={loading}
          style={{ background:'linear-gradient(135deg,#D4AF37,#f0d070)', color:'#0B132B', border:'none', borderRadius:50, padding:'12px 32px', fontWeight:700, cursor:loading?'not-allowed':'pointer', display:'flex', alignItems:'center', gap:8 }}>
          <FiSave size={15}/> {loading ? 'Saving...' : (isEdit ? 'Update Project' : 'Create Project')}
        </button>
      </div>

      {error && <div style={{ background:'#fce4ec', color:'#c62828', borderRadius:12, padding:'12px 20px', marginBottom:20 }}>⚠️ {error}</div>}
      {success && <div style={{ background:'#e8f5e9', color:'#2e7d32', borderRadius:12, padding:'12px 20px', marginBottom:20 }}>✅ {success}</div>}

      {/* Tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:24, flexWrap:'wrap' }}>
        {TABS.map(([k,l]) => (
          <button key={k} type="button" onClick={()=>setTab(k)}
            style={{ padding:'9px 20px', borderRadius:50, border:'2px solid', borderColor:tab===k?'#D4AF37':'#e9ecef', background:tab===k?'#D4AF37':'white', color:tab===k?'#0B132B':'#6c757d', fontWeight:600, fontSize:'0.85rem', cursor:'pointer' }}>
            {l}
          </button>
        ))}
      </div>

      <form id="proj-form" onSubmit={handleSubmit}>

        {/* ── TAB 1: BASIC INFO ── */}
        {tab === 'basic' && (
          <>
            <Section title="Basic Information">
              <div className="row g-3">
                <div className="col-md-6">
                  <Field label="Project Title" req>
                    <input style={inp} value={form.title} onChange={e=>handleTitle(e.target.value)} placeholder="e.g. Aranya Residences" required/>
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field label="Slug (auto-generated)">
                    <input style={{...inp, background:'#f8f9fa'}} value={form.slug} onChange={e=>set('slug',e.target.value)} placeholder="aranya-residences"/>
                  </Field>
                </div>
                <div className="col-md-4">
                  <Field label="City" req>
                    <select style={inp} value={form.city} onChange={e=>set('city',e.target.value)} required>
                      {CITIES.map(c=><option key={c}>{c}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="col-md-4">
                  <Field label="State">
                    <input style={inp} value={form.state} onChange={e=>set('state',e.target.value)} placeholder="Maharashtra"/>
                  </Field>
                </div>
                <div className="col-md-4">
                  <Field label="Status" req>
                    <select style={inp} value={form.status} onChange={e=>set('status',e.target.value)}>
                      {STATUSES.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="col-md-8">
                  <Field label="Location / Address" req>
                    <input style={inp} value={form.location} onChange={e=>set('location',e.target.value)} placeholder="Baner, Pune" required/>
                  </Field>
                </div>
                <div className="col-md-4">
                  <Field label="Pincode">
                    <input style={inp} value={form.pincode} onChange={e=>set('pincode',e.target.value)} placeholder="411045"/>
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field label="Price (display)" req>
                    <input style={inp} value={form.price} onChange={e=>set('price',e.target.value)} placeholder="₹1.2 Cr - ₹2.8 Cr" required/>
                  </Field>
                </div>
                <div className="col-md-3">
                  <Field label="Min Price (₹)">
                    <input style={inp} type="number" value={form.priceMin} onChange={e=>set('priceMin',e.target.value)} placeholder="12000000"/>
                  </Field>
                </div>
                <div className="col-md-3">
                  <Field label="Max Price (₹)">
                    <input style={inp} type="number" value={form.priceMax} onChange={e=>set('priceMax',e.target.value)} placeholder="28000000"/>
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field label="RERA Number">
                    <input style={inp} value={form.reraNumber} onChange={e=>set('reraNumber',e.target.value)} placeholder="P52100012345"/>
                  </Field>
                </div>
                <div className="col-md-6">
                  <Field label="Possession Date">
                    <input style={inp} value={form.possessionDate} onChange={e=>set('possessionDate',e.target.value)} placeholder="Ready to Move / Dec 2026"/>
                  </Field>
                </div>
              </div>
            </Section>
            <Section title="Short Description">
              <Field label="Short Description (for cards)">
                <input style={inp} value={form.shortDescription} onChange={e=>set('shortDescription',e.target.value)} placeholder="One-line tagline for the project"/>
              </Field>
              <Field label="Full Description" req>
                <textarea style={{...inp, minHeight:140, resize:'vertical'}} value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Detailed project description..." required/>
              </Field>
            </Section>
            <Section title="BHK Types">
              <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
                {BHK_OPTIONS.map(b => (
                  <button key={b} type="button" onClick={()=>toggleBhk(b)}
                    style={{ padding:'8px 18px', borderRadius:50, border:'2px solid', borderColor:form.bhkTypes.includes(b)?'#D4AF37':'#e9ecef', background:form.bhkTypes.includes(b)?'#D4AF37':'white', color:form.bhkTypes.includes(b)?'#0B132B':'#6c757d', fontWeight:600, fontSize:'0.85rem', cursor:'pointer' }}>
                    {b}
                  </button>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* ── TAB 2: DETAILS ── */}
        {tab === 'details' && (
          <>
            <Section title="Area & Specifications">
              <div className="row g-3">
                <div className="col-md-4"><Field label="Area (display)"><input style={inp} value={form.area} onChange={e=>set('area',e.target.value)} placeholder="1,100 - 2,800 sq ft"/></Field></div>
                <div className="col-md-4"><Field label="Min Area (sq ft)"><input style={inp} type="number" value={form.areaMin} onChange={e=>set('areaMin',e.target.value)}/></Field></div>
                <div className="col-md-4"><Field label="Max Area (sq ft)"><input style={inp} type="number" value={form.areaMax} onChange={e=>set('areaMax',e.target.value)}/></Field></div>
                <div className="col-md-3"><Field label="Total Units"><input style={inp} type="number" value={form.totalUnits} onChange={e=>set('totalUnits',e.target.value)}/></Field></div>
                <div className="col-md-3"><Field label="Total Towers"><input style={inp} type="number" value={form.totalTowers} onChange={e=>set('totalTowers',e.target.value)}/></Field></div>
                <div className="col-md-3"><Field label="Total Floors"><input style={inp} type="number" value={form.totalFloors} onChange={e=>set('totalFloors',e.target.value)}/></Field></div>
                <div className="col-md-3"><Field label="Land Area"><input style={inp} value={form.landArea} onChange={e=>set('landArea',e.target.value)} placeholder="5 Acres"/></Field></div>
                <div className="col-md-6"><Field label="Latitude"><input style={inp} type="number" step="any" value={form.latitude} onChange={e=>set('latitude',e.target.value)} placeholder="18.5590"/></Field></div>
                <div className="col-md-6"><Field label="Longitude"><input style={inp} type="number" step="any" value={form.longitude} onChange={e=>set('longitude',e.target.value)} placeholder="73.7868"/></Field></div>
              </div>
            </Section>
            <Section title="Highlights">
              {form.highlights.map((h, i) => (
                <div key={i} className="d-flex gap-2 mb-2">
                  <input style={inp} value={h} onChange={e=>arrSet('highlights',i,e.target.value)} placeholder={`Highlight ${i+1}`}/>
                  {form.highlights.length > 1 && <button type="button" onClick={()=>arrDel('highlights',i)} style={{ background:'#fce4ec', border:'none', borderRadius:8, padding:'8px 12px', cursor:'pointer', color:'#c62828' }}><FiTrash2 size={14}/></button>}
                </div>
              ))}
              <button type="button" onClick={()=>arrAdd('highlights','')} style={{ background:'rgba(212,175,55,0.1)', border:'2px dashed #D4AF37', borderRadius:10, padding:'8px 20px', color:'#D4AF37', cursor:'pointer', fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                <FiPlus size={14}/> Add Highlight
              </button>
            </Section>
            <Section title="Nearby Landmarks">
              {form.nearbyLandmarks.map((l, i) => (
                <div key={i} className="row g-2 mb-2 align-items-center">
                  <div className="col-md-4"><input style={inp} value={l.name} onChange={e=>objSet('nearbyLandmarks',i,'name',e.target.value)} placeholder="Landmark name"/></div>
                  <div className="col-md-3"><input style={inp} value={l.distance} onChange={e=>objSet('nearbyLandmarks',i,'distance',e.target.value)} placeholder="1 km"/></div>
                  <div className="col-md-3"><input style={inp} value={l.type} onChange={e=>objSet('nearbyLandmarks',i,'type',e.target.value)} placeholder="school/hospital/road"/></div>
                  <div className="col-md-2">{form.nearbyLandmarks.length > 1 && <button type="button" onClick={()=>arrDel('nearbyLandmarks',i)} style={{ background:'#fce4ec', border:'none', borderRadius:8, padding:'8px 12px', cursor:'pointer', color:'#c62828', width:'100%' }}><FiTrash2 size={14}/></button>}</div>
                </div>
              ))}
              <button type="button" onClick={()=>arrAdd('nearbyLandmarks',{name:'',distance:'',type:''})} style={{ background:'rgba(212,175,55,0.1)', border:'2px dashed #D4AF37', borderRadius:10, padding:'8px 20px', color:'#D4AF37', cursor:'pointer', fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                <FiPlus size={14}/> Add Landmark
              </button>
            </Section>
            <Section title="Flags">
              <div className="d-flex gap-4">
                <label className="d-flex align-items-center gap-2" style={{ cursor:'pointer', fontWeight:600 }}>
                  <input type="checkbox" checked={form.isFeatured} onChange={e=>set('isFeatured',e.target.checked)} style={{ width:18, height:18, accentColor:'#D4AF37' }}/> Featured on Homepage
                </label>
                <label className="d-flex align-items-center gap-2" style={{ cursor:'pointer', fontWeight:600 }}>
                  <input type="checkbox" checked={form.isActive} onChange={e=>set('isActive',e.target.checked)} style={{ width:18, height:18, accentColor:'#28a745' }}/> Active (visible on site)
                </label>
              </div>
            </Section>
          </>
        )}

        {/* ── TAB 3: IMAGES & MEDIA ── */}
        {tab === 'media' && (
          <>
            <Section title="Hero / Banner Image">
              <Field label="Hero Image URL" req>
                <input style={inp} value={form.heroImage} onChange={e=>set('heroImage',e.target.value)} placeholder="https://images.unsplash.com/..." required/>
              </Field>
              {form.heroImage && <img src={form.heroImage} alt="Hero preview" style={{ width:'100%', maxHeight:240, objectFit:'cover', borderRadius:12, marginTop:8 }} onError={e=>(e.target.style.display='none')}/>}
            </Section>
            <Section title="Gallery Images">
              {form.images.map((img, i) => (
                <div key={i} className="mb-2">
                  <div className="d-flex gap-2">
                    <input style={inp} value={img} onChange={e=>arrSet('images',i,e.target.value)} placeholder={`Gallery image ${i+1} URL`}/>
                    {form.images.length > 1 && <button type="button" onClick={()=>arrDel('images',i)} style={{ background:'#fce4ec', border:'none', borderRadius:8, padding:'8px 12px', cursor:'pointer', color:'#c62828' }}><FiTrash2 size={14}/></button>}
                  </div>
                  {img && <img src={img} alt="" style={{ height:60, borderRadius:8, marginTop:4, objectFit:'cover' }} onError={e=>(e.target.style.display='none')}/>}
                </div>
              ))}
              <button type="button" onClick={()=>arrAdd('images','')} style={{ background:'rgba(212,175,55,0.1)', border:'2px dashed #D4AF37', borderRadius:10, padding:'8px 20px', color:'#D4AF37', cursor:'pointer', fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                <FiPlus size={14}/> Add Image URL
              </button>
            </Section>
            <Section title="Video & Brochure">
              <div className="row g-3">
                <div className="col-md-6"><Field label="Video Tour URL"><input style={inp} value={form.videoUrl} onChange={e=>set('videoUrl',e.target.value)} placeholder="https://youtube.com/..."/></Field></div>
                <div className="col-md-6"><Field label="Brochure URL (PDF)"><input style={inp} value={form.brochureUrl} onChange={e=>set('brochureUrl',e.target.value)} placeholder="https://...brochure.pdf"/></Field></div>
              </div>
            </Section>
          </>
        )}

        {/* ── TAB 4: AMENITIES ── */}
        {tab === 'amenity' && (
          <Section title="Select Amenities">
            <p style={{ color:'#6c757d', fontSize:'0.88rem', marginBottom:16 }}>
              Selected: <strong style={{ color:'#D4AF37' }}>{form.amenities.length}</strong> amenities
            </p>
            <div className="row g-2">
              {ALL_AMENITIES.map(a => (
                <div key={a} className="col-6 col-md-4 col-lg-3">
                  <label onClick={()=>toggleAmenity(a)}
                    style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', borderRadius:10, border:'2px solid', borderColor:form.amenities.includes(a)?'#D4AF37':'#e9ecef', background:form.amenities.includes(a)?'rgba(212,175,55,0.1)':'white', cursor:'pointer', transition:'all 0.2s' }}>
                    <input type="checkbox" checked={form.amenities.includes(a)} readOnly style={{ accentColor:'#D4AF37' }}/>
                    <span style={{ fontSize:'0.85rem', fontWeight:500 }}>{a}</span>
                  </label>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ── TAB 5: CONFIGURATION ── */}
        {tab === 'config' && (
          <Section title="Unit Configuration (BHK-wise Pricing)">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr auto', gap:8, marginBottom:8 }}>
              {['Type (BHK)','Area','Price',''].map(h=><div key={h} style={{ fontSize:'0.8rem', fontWeight:700, color:'#6c757d', padding:'0 4px' }}>{h}</div>)}
            </div>
            {form.configuration.map((c, i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr auto', gap:8, marginBottom:8 }}>
                <select style={inp} value={c.bhk} onChange={e=>objSet('configuration',i,'bhk',e.target.value)}>
                  <option value="">Select BHK</option>
                  {BHK_OPTIONS.map(b=><option key={b}>{b}</option>)}
                </select>
                <input style={inp} value={c.area} onChange={e=>objSet('configuration',i,'area',e.target.value)} placeholder="1,200 sq ft"/>
                <input style={inp} value={c.price} onChange={e=>objSet('configuration',i,'price',e.target.value)} placeholder="₹1.2 Cr"/>
                {form.configuration.length > 1 && <button type="button" onClick={()=>arrDel('configuration',i)} style={{ background:'#fce4ec', border:'none', borderRadius:8, padding:'0 12px', cursor:'pointer', color:'#c62828' }}><FiTrash2 size={14}/></button>}
              </div>
            ))}
            <button type="button" onClick={()=>arrAdd('configuration',{bhk:'',area:'',price:''})} style={{ background:'rgba(212,175,55,0.1)', border:'2px dashed #D4AF37', borderRadius:10, padding:'8px 20px', color:'#D4AF37', cursor:'pointer', fontWeight:600, display:'flex', alignItems:'center', gap:6, marginTop:8 }}>
              <FiPlus size={14}/> Add Configuration Row
            </button>
          </Section>
        )}

        {/* Save button at bottom */}
        <div className="d-flex justify-content-end gap-3 mt-2">
          <Link to="/admin/projects" style={{ background:'#f8f9fa', color:'#6c757d', border:'2px solid #dee2e6', borderRadius:50, padding:'12px 28px', fontWeight:600, textDecoration:'none', display:'flex', alignItems:'center' }}>
            Cancel
          </Link>
          <button type="submit" disabled={loading}
            style={{ background:'linear-gradient(135deg,#D4AF37,#f0d070)', color:'#0B132B', border:'none', borderRadius:50, padding:'12px 36px', fontWeight:700, cursor:loading?'not-allowed':'pointer', display:'flex', alignItems:'center', gap:8 }}>
            <FiSave size={15}/> {loading ? 'Saving...' : (isEdit ? 'Update Project' : 'Create Project')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AdminProjectForm
