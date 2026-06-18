# Visual Reference Contract — Monton-Inspired Homepage Redesign

Status: Implemented / frontend-verified draft

## Reference Source

- Reference URL: `https://www.montonsports.com`
- User-provided screenshots:
  - `/var/folders/ll/9wqtdp055w745z092pntl1nm0000gn/T/codex-clipboard-ec84b858-d101-4d43-9cef-57c549dfb43b.png`
  - `/var/folders/ll/9wqtdp055w745z092pntl1nm0000gn/T/codex-clipboard-32fefe98-eefb-4ba7-9ac2-35a07f59f8b4.png`
  - `/Users/apple/Library/Containers/com.tencent.xinWeChat/Data/Documents/xwechat_files/wxid_pwvfy14isjbz22_ab9b/temp/InputTemp/b265d714-aaa8-40cc-83cd-35086f6e1ac6.png`

## Source Boundary

Competitor/reference rebuild. The implementation may preserve the visual skeleton and rhythm, but must not copy Monton's logo, photography, product names, campaign text, customer marks, or copyrighted brand assets.

## Target Visual Skeleton

- Dark sport-retail navigation with uppercase category rhythm.
- Large image-led campaign hero occupying the first viewport.
- Short hero copy, two primary CTAs, and small buyer path labels.
- Three tall visual entry tiles immediately below hero.
- Mosaic/editorial/product grid below the entry tiles.
- Product category cards below the image-led upper funnel.
- B2B RFQ flow stays present but is visually secondary until after the campaign sections.

## Must Preserve

- Campaign-first homepage feel.
- Realistic cycling photography as the dominant visual layer.
- Short uppercase labels and CTA rhythm.
- Big image blocks, not dense procurement text.
- B2B buyer paths and RFQ conversion path.

## Must Differentiate

- Original brand name: EuroVelo.
- Original copy and B2B positioning.
- No Monton images, logo, SKMT text, product marks, or campaign wording.
- External photography is temporary placeholder imagery and must not be represented as owned product/factory/customer proof.

## Implementation Notes

- Removed the previous long text-heavy homepage module sequence from `src/pages/index.astro`.
- Added `CampaignTiles.astro` and `CampaignMosaic.astro`.
- Rebuilt `HeroSection.astro` around a real-photo campaign composition.
- Reworked `ProductCategorySnapshot.astro` into image-led product/category cards.
- Updated `SiteHeader.astro` to dark sport navigation.
- Replaced CSS-generated fake visual assets with stable Unsplash image URLs.

## Image Asset Boundary

Current imagery uses external Unsplash-hosted placeholder/reference photography. These assets improve visual realism for design validation but are not final owned product photography. Before production release, replace with licensed, generated, or self-owned images and record license/provenance in the asset ledger.

## Verification Evidence

- `npm run build`: passed with `0 errors`, `0 warnings`, `0 hints`.
- Browser screenshots were taken after implementation for desktop hero and below-fold tile sections.

## Known Deviations / Risks

- The site now matches Monton's structural rhythm, but does not yet have custom owned EuroVelo photography.
- Some placeholder imagery shows general cycling footwear/apparel rather than exact EuroVelo sock products.
- QA release should require a later asset provenance pass.
