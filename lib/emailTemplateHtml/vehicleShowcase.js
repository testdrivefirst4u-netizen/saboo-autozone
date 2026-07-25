// Full standalone HTML email template — "Ashok Leyland Market — All Vehicles".
// Every vehicle name, image URL, price, and slug here was cross-checked
// against the live /api/vehicles response before being saved, so nothing
// in this template is fabricated. Header/footer use the real logo, converted
// from WebP to PNG and hosted on ImageKit — email clients (especially
// Outlook desktop) don't reliably render WebP, and the source /img/logo.webp
// URL also isn't reachable pre-deploy. Dimensions (160x46 / 140x40) match
// the source file's true 3.507:1 ratio so it isn't squished. Matches the
// live site's actual look — white navbar, brand maroon (#9E2A31) accents,
// light (#F2F6F9) footer with a maroon bottom bar — instead of an invented
// black theme.
export const VEHICLE_SHOWCASE_HTML = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
  <meta name="x-apple-disable-message-reformatting"/>
  <meta name="color-scheme" content="light"/>
  <meta name="supported-color-schemes" content="light"/>
  <title>Saboo AutoZone — Ashok Leyland Commercial Vehicles | Best Prices in Hyderabad</title>
  <!--[if mso]>
  <noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
  <![endif]-->
  <style>
    :root{color-scheme:light only;supported-color-schemes:light only}
    body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
    table,td{mso-table-lspace:0pt;mso-table-rspace:0pt}
    img{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none;display:block}
    body{margin:0;padding:0;background:#F2F2F2;font-family:Arial,Helvetica,sans-serif}
    a{text-decoration:none}
    .email-wrapper{width:100%;max-width:640px;margin:0 auto}
    .vehicle-card{background:#FFFFFF;border-radius:0;overflow:hidden}
    .vehicle-img{width:100%;height:auto;display:block}
    .vehicle-name{font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;color:#1A1A1A;margin:0 0 4px 0;text-transform:uppercase;letter-spacing:.5px}
    .vehicle-cat{font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#FFFFFF;background:#9E2A31;padding:2px 8px;border-radius:2px;display:inline-block;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px}
    .vehicle-price{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#555;margin:0 0 12px 0}
    .vehicle-price strong{color:#9E2A31;font-size:17px}
    .btn-explore{display:inline-block;background:#9E2A31;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;padding:9px 20px;text-decoration:none;text-transform:uppercase;letter-spacing:.8px;border-radius:2px}
    .btn-price{display:inline-block;background:#1A1A1A;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;padding:9px 16px;text-decoration:none;text-transform:uppercase;letter-spacing:.8px;border-radius:2px;margin-left:6px}
    .divider{border:none;border-top:1px solid #EBEBEB;margin:0}
    .section-label{font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#888;letter-spacing:2px;text-transform:uppercase;margin:0}
    /* Fluid two-column cards — reflow to a single column purely from
       min-width, with no @media dependency. Many mobile mail clients
       (webmail reading panes especially) don't reliably apply @media
       queries at all, so anything relying only on a breakpoint can end
       up stuck at cramped, un-stacked columns on a real phone. */
    .two-col-fluid{font-size:0}
    .two-col-cell{display:inline-block;width:48%;min-width:230px;max-width:100%;vertical-align:top;font-size:14px;box-sizing:border-box}
    @media only screen and (max-width:640px){
      .email-wrapper{width:100%!important}
      .vehicle-card{margin-bottom:2px}
      .hide-mobile{display:none!important}
      .full-mobile{width:100%!important;display:block!important}
      h1{font-size:24px!important}
      .hero-pad{padding:28px 20px 24px!important}
      .four-col-cell{display:inline-block!important;width:46%!important}
    }
    /* Force light mode — stop mail clients (Gmail app, Outlook.com, Apple
       Mail) from auto-inverting this light-themed design into a broken
       dark-mode version with mismatched brand colors. The color-scheme
       meta/CSS above covers most clients; these two selectors are the
       documented fallback for Gmail's Android/iOS app, which sometimes
       ignores color-scheme and does its own heuristic re-coloring. */
    @media (prefers-color-scheme: dark) {
      body, .email-wrapper { background-color: #F2F2F2 !important; }
      .force-white { background-color: #FFFFFF !important; }
    }
    [data-ogsc] body, [data-ogsc] .email-wrapper { background-color: #F2F2F2 !important; }
    [data-ogsc] .force-white { background-color: #FFFFFF !important; }
  </style>
</head>
<body style="margin:0;padding:0;background:#F2F2F2">

<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;color:#F2F2F2;line-height:1px">
  Ashok Leyland Commercial Vehicles — Best prices in Hyderabad & Telangana. Bada Dost, DOST, Partner, MiTR &amp; more. Limited offers. Call 91002 55555.
</div>

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F2F2F2;padding:20px 0">
<tr><td align="center">
<table class="email-wrapper" width="640" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;width:100%">

  <tr><td style="padding:0">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" class="force-white" style="background:#FFFFFF">
      <tr>
        <td style="padding:16px 24px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td>
                <img src="https://ik.imagekit.io/2yj07feiq/email-assets/saboo-logo-email.png" alt="Saboo AutoZone" width="160" height="46" style="width:160px;height:46px;display:block"/>
                <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:9px;color:#777777;letter-spacing:2px;text-transform:uppercase">
                  Authorised Ashok Leyland Dealer · Hyderabad & Telangana
                </p>
              </td>
              <td align="right" style="vertical-align:middle">
                <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:#9E2A31;text-decoration:none">
                  📞 91002 55555
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr><td style="height:4px;background:#9E2A31;line-height:4px;font-size:4px">&nbsp;</td></tr>
    </table>
  </td></tr>

  <tr><td style="padding:0">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#7A1F26">
      <tr>
        <td class="hero-pad" style="padding:36px 28px 32px;background:linear-gradient(135deg,#7A1F26 0%,#9E2A31 55%,#5C1418 100%)">
          <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#F2C14E;letter-spacing:3px;text-transform:uppercase">Commercial Vehicles · July 2026</p>
          <h1 style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:30px;font-weight:900;color:#FFFFFF;line-height:1.15;letter-spacing:-.5px">
            Build Your Business<br/>
            <span style="color:#F2C14E">With Ashok Leyland</span>
          </h1>
          <p style="margin:0 0 22px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#F3D9DB;line-height:1.55">
            Hyderabad's most trusted Ashok Leyland dealer. Best prices, lowest down payment, flexible finance — delivered to your doorstep.
          </p>
          <div>
            <span style="display:inline-block;background:#F2C14E;color:#5C1418;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;padding:5px 12px;letter-spacing:.5px;border-radius:2px;margin:0 8px 8px 0">✓ Lowest Down Payment</span>
            <span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;padding:4px 11px;letter-spacing:.5px;border-radius:2px;margin:0 8px 8px 0">✓ Easy Finance</span>
            <span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;padding:4px 11px;letter-spacing:.5px;border-radius:2px;margin:0 8px 8px 0">✓ 12 Locations</span>
          </div>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:24px 24px 10px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td>
          <p class="section-label">SCV Goods Carrier</p>
          <h2 style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:900;color:#1A1A1A;letter-spacing:-.3px">City Delivery Vehicles</h2>
          <p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#777">Compact, agile — built for last-mile delivery in tight city lanes</p>
        </td>
        <td align="right" style="vertical-align:bottom">
          <div style="width:48px;height:4px;background:#9E2A31;border-radius:2px;margin-left:auto"></div>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:12px 24px 8px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr>
              <td style="padding:0">
                <a href="https://www.sabooautozone.com/bada-dost-i2-on-road-price-in-hyderabad" target="_blank">
                  <img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_02_Know-Your-Vehicle-680x407px_Z5Sdc-t4s.png"
                    alt="Bada Dost i2" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/>
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 14px 16px">
                <span class="vehicle-cat">SCV</span>
                <p class="vehicle-name">BADA DOST i2</p>
                <p class="vehicle-price">Starts at <strong>₹8.85 Lakh*</strong></p>
                <table cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td><a href="https://www.sabooautozone.com/bada-dost-i2-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                    <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr>
              <td style="padding:0">
                <a href="https://www.sabooautozone.com/bada-dost-cng-on-road-price-in-hyderabad" target="_blank">
                  <img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_03_Bada-Dost-CNG_Eu4ivChgn.png"
                    alt="Bada Dost CNG" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/>
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 14px 16px">
                <span class="vehicle-cat" style="background:#1A7A3C">CNG</span>
                <p class="vehicle-name">BADA DOST CNG</p>
                <p class="vehicle-price">Starts at <strong>₹9.00 Lakh*</strong></p>
                <table cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td><a href="https://www.sabooautozone.com/bada-dost-cng-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                    <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #1A7A3C">
            <tr><td><a href="https://www.sabooautozone.com/dost-cng-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_04_Dost-CNG_k6S9AHCQ4.png" alt="Dost CNG" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">CNG</span>
              <p class="vehicle-name">DOST CNG</p>
              <p class="vehicle-price">Starts at <strong>₹8.15 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-cng-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/bada-dost-i4-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_02_Bada-Dost_1847-copy-3_bdB1UBpL-.png" alt="Bada Dost i4" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">BADA DOST i4</p>
              <p class="vehicle-price">Starts at <strong>₹9.80 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/bada-dost-i4-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/bada-dost-i5-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_08_Bada-Dost-i5-1_uAC0XxQ26.png" alt="Bada Dost i5" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">BADA DOST i5</p>
              <p class="vehicle-price">Starts at <strong>₹9.81 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/bada-dost-i5-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/bada-dost-i5-plus-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2025_09_backend_wp-content_uploads_2025_08_backend_wp-content_uploads_2025_02_backend_wp-content_uploads_2025_01_Bada_Dost_i5_RD__qsDbA.png" alt="Bada Dost i5+" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">BADA DOST i5+</p>
              <p class="vehicle-price">Starts at <strong>₹10.40 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/bada-dost-i5-plus-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/bada-dost-i5-xl-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2025_09_Bada-Dost-i5-XL_KVf1lGJAD.png" alt="Bada Dost i5 XL" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">BADA DOST i5 XL</p>
              <p class="vehicle-price">Starts at <strong>₹10.22 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/bada-dost-i5-xl-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/bada-dost-i6-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2025_11_Bada-Dost-i6_knaqFo_G0.png" alt="Bada Dost i6" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">BADA DOST i6</p>
              <p class="vehicle-price">Starts at <strong>₹10.99 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/bada-dost-i6-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/dost-xl-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/Dost-XL-New_PqOC5cNfp.jpg" alt="DOST XL" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">DOST XL</p>
              <p class="vehicle-price">Starts at <strong>₹7.90 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-xl-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/dost-plus-xl-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2025_02_backend_wp-content_uploads_2025_01_Dost-XL_Ss4sEBGZC.png" alt="DOST+XL" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">DOST + XL</p>
              <p class="vehicle-price">Starts at <strong>₹8.20 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-plus-xl-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #1A6BAA">
            <tr><td><a href="https://www.sabooautozone.com/dost-twin-fuel-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/Dost-Twin-Fuel-KV-2_Without-Load_t5tNL_jdt.jpg" alt="Dost Twin Fuel" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A6BAA">TWIN FUEL</span>
              <p class="vehicle-name">DOST TWIN FUEL</p>
              <p class="vehicle-price">Starts at <strong>₹8.20 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-twin-fuel-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #1A6BAA">
            <tr><td><a href="https://www.sabooautozone.com/dost-xl-twin-fuel-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/Dost-XL-Twin-Fuel-KV_With-Load-2_sZrY7MD3g.jpg" alt="Dost+XL Twin Fuel" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A6BAA">TWIN FUEL</span>
              <p class="vehicle-name">DOST + XL TWIN FUEL</p>
              <p class="vehicle-price">Starts at <strong>₹8.75 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-xl-twin-fuel-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px 16px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #1A7A3C">
            <tr><td><a href="https://www.sabooautozone.com/dost-xl-cng-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/DostXL-CNG-2_bfnYM7MSx.jpg" alt="DOST+XL CNG" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">CNG</span>
              <p class="vehicle-name">DOST + XL CNG</p>
              <p class="vehicle-price">Starts at <strong>₹8.65 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/dost-xl-cng-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/saathi-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/backend_wp-content_uploads_2025_01_Saathi-4_7woaqkohi.jpg" alt="SAATHI" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">SCV</span>
              <p class="vehicle-name">SAATHI</p>
              <p class="vehicle-price">Starts at <strong>₹6.45 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/saathi-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td style="background:#9E2A31;padding:18px 24px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:900;color:#FFFFFF;letter-spacing:-.3px">
            LCV Goods Carrier
          </p>
          <p style="margin:3px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#F3D9DB">Bigger payloads · Longer hauls · Growing businesses</p>
        </td>
        <td align="right">
          <div style="width:40px;height:4px;background:#F2C14E;margin-left:auto"></div>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:12px 24px 16px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/partner-6-tyre-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_03_Partner_6T_HSD-1_p2RPGfloe.png" alt="Partner 6 Tyre" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">LCV</span>
              <p class="vehicle-name">PARTNER 6 TYRE</p>
              <p class="vehicle-price">Starts at <strong>₹16.18 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/partner-6-tyre-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/partner-4-tyre-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/Partner-4T_HSD-2_XEy0rTP9M.jpg" alt="Partner 4 Tyre" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">LCV</span>
              <p class="vehicle-name">PARTNER 4 TYRE</p>
              <p class="vehicle-price">Starts at <strong>₹15.95 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/partner-4-tyre-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td style="background:#9E2A31;padding:18px 24px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:900;color:#FFFFFF">LCV Passenger</p>
          <p style="margin:3px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#F3D9DB">School &amp; Staff Buses · Ambulance · Built for safety</p>
        </td>
        <td align="right"><div style="width:40px;height:4px;background:#F2C14E;margin-left:auto"></div></td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:12px 24px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/mitr-school-bus-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/MiTR-School-Bus_D5pX2bIP4.jpg" alt="MiTR School Bus" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">PASSENGER</span>
              <p class="vehicle-name">MiTR SCHOOL BUS</p>
              <p class="vehicle-price">Starts at <strong>₹22.32 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/mitr-school-bus-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
            <tr><td><a href="https://www.sabooautozone.com/mitr-staff-bus-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/MiTR-Staff-Bus_JQj0RL_FQ.jpg" alt="MiTR Staff Bus" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat">PASSENGER</span>
              <p class="vehicle-name">MiTR STAFF BUS</p>
              <p class="vehicle-price">Starts at <strong>₹25.19 Lakh*</strong></p>
              <table cellpadding="0" cellspacing="0" border="0"><tr>
                <td><a href="https://www.sabooautozone.com/mitr-staff-bus-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Explore</a></td>
                <td style="padding-left:6px"><a href="https://www.sabooautozone.com/vehicles" target="_blank" class="btn-price">Get Price</a></td>
              </tr></table>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:8px 24px 16px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-top:3px solid #9E2A31">
      <tr>
        <td width="50%">
          <a href="https://www.sabooautozone.com/mitr-ambulance-on-road-price-in-hyderabad" target="_blank">
            <img src="https://ik.imagekit.io/2yj07feiq/vehicles/_backend_wp-content_uploads_2024_03_MiTR-Ambulance-2_cFqfL7dAU.png" alt="MiTR Ambulance" width="100%" style="width:100%;height:auto;display:block;background:#F0F0F0"/>
          </a>
        </td>
        <td width="50%" style="padding:20px 20px;vertical-align:middle">
          <span class="vehicle-cat">SPECIAL</span>
          <p class="vehicle-name" style="font-size:18px">MiTR AMBULANCE</p>
          <p class="vehicle-price">Price on request</p>
          <p style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#888;line-height:1.5">Custom-built for medical transport. Contact us for specifications and pricing.</p>
          <table cellpadding="0" cellspacing="0" border="0"><tr>
            <td><a href="https://www.sabooautozone.com/mitr-ambulance-on-road-price-in-hyderabad" target="_blank" class="btn-explore">Enquire Now</a></td>
          </tr></table>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td style="background:#0D2B1A;padding:18px 24px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:900;color:#FFFFFF">Electric Vehicles <span style="color:#2ECC71">⚡</span></p>
          <p style="margin:3px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#AAAAAA">Switch Mobility · Zero tailpipe emissions · Future-ready fleet</p>
        </td>
        <td align="right"><div style="width:40px;height:4px;background:#2ECC71;margin-left:auto"></div></td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:12px 24px 16px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F0FAF3;border-top:3px solid #2ECC71">
            <tr><td><a href="https://www.sabooautozone.com/switch-eiv22-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/eiV22-2-removebg-preview_6mr2qNynz.png" alt="Switch EiV22" width="100%" style="width:100%;height:auto;display:block;background:#F0FAF3"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">ELECTRIC</span>
              <p class="vehicle-name">SWITCH EiV22</p>
              <p class="vehicle-price" style="color:#555">Price on request</p>
              <a href="https://www.sabooautozone.com/switch-eiv22-on-road-price-in-hyderabad" target="_blank" class="btn-explore" style="background:#1A7A3C">Enquire Now</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F0FAF3;border-top:3px solid #2ECC71">
            <tr><td><a href="https://www.sabooautozone.com/switch-eiv12-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/eiV12-2-removebg-preview_I2byiX6Xc.png" alt="Switch EiV12" width="100%" style="width:100%;height:auto;display:block;background:#F0FAF3"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">ELECTRIC</span>
              <p class="vehicle-name">SWITCH EiV12</p>
              <p class="vehicle-price" style="color:#555">Price on request</p>
              <a href="https://www.sabooautozone.com/switch-eiv12-on-road-price-in-hyderabad" target="_blank" class="btn-explore" style="background:#1A7A3C">Enquire Now</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F0FAF3;border-top:3px solid #2ECC71">
            <tr><td><a href="https://www.sabooautozone.com/switch-iev4-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/IeV4-fmgc-removebg-preview_9d139bb_Q.png" alt="Switch IeV4" width="100%" style="width:100%;height:auto;display:block;background:#F0FAF3"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">ELECTRIC</span>
              <p class="vehicle-name">SWITCH IeV4</p>
              <p class="vehicle-price" style="color:#555">Price on request</p>
              <a href="https://www.sabooautozone.com/switch-iev4-on-road-price-in-hyderabad" target="_blank" class="btn-explore" style="background:#1A7A3C">Enquire Now</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F0FAF3;border-top:3px solid #2ECC71">
            <tr><td><a href="https://www.sabooautozone.com/switch-iev3-on-road-price-in-hyderabad" target="_blank"><img src="https://ik.imagekit.io/2yj07feiq/vehicles/IeV3-organized-retail-removebg-preview_ENEcRzc2x.png" alt="Switch IeV3" width="100%" style="width:100%;height:auto;display:block;background:#F0FAF3"/></a></td></tr>
            <tr><td style="padding:14px 14px 16px">
              <span class="vehicle-cat" style="background:#1A7A3C">ELECTRIC</span>
              <p class="vehicle-name">SWITCH IeV3</p>
              <p class="vehicle-price" style="color:#555">Price on request</p>
              <a href="https://www.sabooautozone.com/switch-iev3-on-road-price-in-hyderabad" target="_blank" class="btn-explore" style="background:#1A7A3C">Enquire Now</a>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td style="background:#9E2A31;padding:28px 24px;text-align:center">
    <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:rgba(255,255,255,.8);letter-spacing:1px;text-transform:uppercase">See the complete lineup</p>
    <p style="margin:0 0 20px;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:900;color:#FFFFFF;line-height:1.2">Explore All Vehicles &amp; Get Best Prices</p>
    <a href="https://www.sabooautozone.com/vehicles" target="_blank"
      style="display:inline-block;background:#FFFFFF;color:#9E2A31;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:900;padding:14px 36px;text-decoration:none;border-radius:2px;letter-spacing:.5px;text-transform:uppercase">
      View All Vehicles →
    </a>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:24px 24px 20px">
    <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#888;letter-spacing:2px;text-transform:uppercase;text-align:center">Why Choose Saboo AutoZone</p>
    <table width="100%" cellpadding="0" cellspacing="0" border="0" class="four-col">
      <tr>
        <td width="25%" class="four-col-cell" style="text-align:center;padding:0 6px 12px">
          <p style="margin:0 0 4px;font-size:22px">🏆</p>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Authorised<br/>Dealer</p>
        </td>
        <td width="25%" class="four-col-cell" style="text-align:center;padding:0 6px 12px">
          <p style="margin:0 0 4px;font-size:22px">📍</p>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#1A1A1A;text-transform:uppercase">12 Locations<br/>in Telangana</p>
        </td>
        <td width="25%" class="four-col-cell" style="text-align:center;padding:0 6px 12px">
          <p style="margin:0 0 4px;font-size:22px">💰</p>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Easy Finance<br/>Options</p>
        </td>
        <td width="25%" class="four-col-cell" style="text-align:center;padding:0 6px 12px">
          <p style="margin:0 0 4px;font-size:22px">🔧</p>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Expert<br/>Service</p>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td style="background:#9E2A31;padding:18px 24px">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:900;color:#FFFFFF">Our Locations</p>
          <p style="margin:3px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#F3D9DB">12 Showrooms across Hyderabad &amp; Telangana</p>
        </td>
        <td align="right"><div style="width:40px;height:4px;background:#F2C14E;margin-left:auto"></div></td>
      </tr>
    </table>
  </td></tr>

  <tr><td class="force-white" style="background:#FFFFFF;padding:16px 24px 8px">
    <div class="two-col-fluid">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Uppal</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Plot No:2-41/A, Near Uppal Bus Stand, Warangal High Way, Uppal, Hyderabad - 500039</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Kukkatpally</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Pragathi Nagar, Moosapet, Hyderabad, Telangana 500072</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">LB Nagar</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">H.NO:66/4, Opp: Big Bazar, Near Kamineni Hospital Bypass Road, LB Nagar, Hyderabad - 500074</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Attapur</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">H.NO: 4-25-5-1/3, Suleman Nagar, Opp: Fish Building, Pillar No:238, Rajendra Nagar, Hyderabad, Telangana - 500052</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Jodimetla</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">H.NO:2-150, SYR Gardens, Jodimetla, Ghatkesar, Warangal Hwy Road, Hyderabad, Telangana 501301</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Chakripuram</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Plot No. 118, Chakripuram 'X' Road, Cherlapally Jail Road, Kushaiguda, Hyderabad</p>
              <a href="tel:+919618244408" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 96182 44408</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Mahbubnagar</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Plot no:7, Survey no:11, near SVS Hospital, Opp: Indian Oil Petrol Bunk, Yenugonda, Mahabub Nagar, Telangana 509001</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Gadwal</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Plot No:2L, P NO:50/91, Opp: JP Camp, Near Rural Police Station, Kurnool Road, Jogulamba, Gadwal, Telangana 509125</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Nagarkurnool</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">HNo: 5-93/A/1, Opp. Geetanjali Jr. College, Beside Maruthi Suzuki Car Showroom, Uyyalawada, Nagarkurnool, Telangana - 509209</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Siddipet</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Plot No:11, Ponnal Village Road, Siddipet, Telangana 502103</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
    </div>
    <div class="two-col-fluid" style="margin-top:8px 0 4px">
      <div class="two-col-cell" style="padding-right:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Sangareddy</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">Sy No: 777/3, Kandi (V&amp;M), Beside MAR Garden, Sangareddy, Telangana 502295</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
      <div class="two-col-cell" style="padding-left:8px">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F8F8F8;border-left:3px solid #9E2A31">
            <tr><td style="padding:12px 14px 16px">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;text-transform:uppercase">Vikarabad</p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666;line-height:1.5">H NO: 3-2-41/1 Yennepally, Opp. Mazeed, Hyderabad Rd, Vikarabad, Telangana 501101</p>
              <a href="tel:+919100255555" style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#9E2A31">📞 91002 55555</a>
            </td></tr>
          </table>
      </div>
    </div>
  </td></tr>

  <tr><td style="background:#F7F7F7;padding:18px 24px;border-top:2px solid #EBEBEB">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="center">
          <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#444;text-align:center">
            Questions? Our team is ready.
          </p>
          <div style="text-align:center">
            <a href="tel:+919100255555" style="display:inline-block;background:#9E2A31;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;padding:10px 20px;text-decoration:none;border-radius:2px;letter-spacing:.5px;margin:0 5px 8px">
              📞 Call 91002 55555
            </a>
            <a href="https://wa.me/919100255555?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Ashok%20Leyland%20commercial%20vehicles." target="_blank"
              style="display:inline-block;background:#25D366;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;padding:10px 20px;text-decoration:none;border-radius:2px;letter-spacing:.5px;margin:0 5px 8px">
              💬 WhatsApp Us
            </a>
          </div>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td style="background:#F2F6F9;padding:24px 24px 20px">
    <img src="https://ik.imagekit.io/2yj07feiq/email-assets/saboo-logo-email.png" alt="Saboo AutoZone" width="140" height="40" style="width:140px;height:40px;display:block;margin:0 auto 10px"/>
    <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666666;text-align:center;letter-spacing:.5px">
      Authorised Ashok Leyland Dealer · Hyderabad &amp; Telangana
    </p>
    <p style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#555555;text-align:center;line-height:1.6">
      12 Showrooms across Hyderabad, Mahbubnagar, Gadwal, Nagarkurnool, Siddipet, Sangareddy &amp; Vikarabad
    </p>
    <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin-bottom:16px">
      <tr>
        <td style="padding:0 5px"><a href="https://facebook.com" target="_blank" style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#9E2A31;text-decoration:none">Facebook</a></td>
        <td style="color:#999999;font-size:10px;padding:0 3px">·</td>
        <td style="padding:0 5px"><a href="https://www.instagram.com/saboo_autozone/" target="_blank" style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#9E2A31;text-decoration:none">Instagram</a></td>
        <td style="color:#999999;font-size:10px;padding:0 3px">·</td>
        <td style="padding:0 5px"><a href="https://x.com/sabooautozone1" target="_blank" style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#9E2A31;text-decoration:none">X (Twitter)</a></td>
        <td style="color:#999999;font-size:10px;padding:0 3px">·</td>
        <td style="padding:0 5px"><a href="https://youtube.com" target="_blank" style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#9E2A31;text-decoration:none">YouTube</a></td>
      </tr>
    </table>
    <hr style="border:none;border-top:1px solid #DCE3E8;margin:0 0 14px"/>
    <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:9px;color:#777777;text-align:center;line-height:1.6">
      *Prices are ex-showroom, Hyderabad. Prices are subject to change without notice. T&amp;C Apply.
    </p>
    <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:9px;color:#777777;text-align:center;line-height:1.6">
      You are receiving this email because you have expressed interest in commercial vehicles or have interacted with Saboo AutoZone.
    </p>
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:9px;color:#777777;text-align:center">
      <a href="https://www.sabooautozone.com/terms-and-conditions" target="_blank" style="color:#9E2A31;text-decoration:none">Privacy Policy</a>
      &nbsp;·&nbsp;
      <a href="mailto:info@sabooautozone.com?subject=Unsubscribe" style="color:#777777;text-decoration:none">Unsubscribe</a>
      &nbsp;·&nbsp;
      <a href="https://www.sabooautozone.com" target="_blank" style="color:#777777;text-decoration:none">Visit Website</a>
    </p>
  </td></tr>

  <tr><td style="background:#9E2A31;padding:14px 24px;text-align:center">
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#FFFFFF;text-align:center">© 2026 Saboo AutoZone. All rights reserved.</p>
  </td></tr>

</table>
</td></tr>
</table>

</body>
</html>`;
