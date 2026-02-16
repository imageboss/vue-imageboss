<script setup lang="ts">
import { buildUrl, buildUrlObject, buildSrcSet } from '@imageboss/vue';

const demoPath = '/examples/02.jpg';

// Example srcset: multiple widths for responsive images
const urlObject = buildUrlObject(demoPath, { operation: 'width' }, { widths: [200, 400, 600, 800] });
const srcsetExample = buildSrcSet(demoPath, { operation: 'width' }, { widths: [200, 400, 600] });
</script>

<template>
  <div class="playground">
    <h1>@imageboss/vue Playground</h1>
    <p>Using source <code>boss-images</code>. Replace with your ImageBoss source to see your images.</p>

    <section>
      <h2>IbImg – responsive (uses srcset)</h2>
      <p>This image uses <code>srcset</code> so the browser picks the right width. Resize the window to see different URLs load.</p>
      <ib-img
        :src="demoPath"
        sizes="100vw"
        width="66"
        height="100"
        alt="Responsive image"
      />
    </section>

    <section>
      <h2>buildUrlObject() / buildSrcSet() – srcset output</h2>
      <p><strong>src:</strong></p>
      <p class="url-line">{{ urlObject.src }}</p>
      <p><strong>srcset (custom widths 200, 400, 600, 800):</strong></p>
      <p class="url-line srcset-line">{{ urlObject.srcset }}</p>
      <p><strong>buildSrcSet() with widths [200, 400, 600]:</strong></p>
      <p class="url-line srcset-line">{{ srcsetExample }}</p>
      <p>Image using that urlObject (same as IbImg under the hood):</p>
      <img
        :src="urlObject.src"
        :srcset="urlObject.srcset"
        sizes="(min-width: 600px) 400px, 200px"
        width="400"
        height="300"
        alt="Manual srcset example"
      />
    </section>

    <section>
      <h2>IbImg – fixed cover</h2>
      <ib-img
        :src="demoPath"
        fixed
        :width="320"
        :height="320"
        alt="Fixed cover"
      />
    </section>

    <section>
      <h2>Cover with options (blur, format)</h2>
      <div class="grid grid-3">
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover', width: 200, height: 200 }"
            alt="Cover default"
          />
          <figcaption>cover (default)</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover', width: 200, height: 200, options: 'blur:2' }"
            alt="Cover with blur"
          />
          <figcaption>cover + blur:2</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover', width: 200, height: 200, options: 'blur:4,grayscale:true' }"
            alt="Cover blur + grayscale"
          />
          <figcaption>cover + blur:4, grayscale</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>Cover modes (center, smart)</h2>
      <div class="grid grid-3">
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover:center', width: 200, height: 200 }"
            alt="Cover center"
          />
          <figcaption>cover:center</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover:smart', width: 200, height: 200 }"
            alt="Cover smart"
          />
          <figcaption>cover:smart</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            fixed
            :width="200"
            :height="200"
            :img-params="{ operation: 'cover:northeast', width: 200, height: 200 }"
            alt="Cover northeast"
          />
          <figcaption>cover:northeast</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>Width with options (blur, grayscale, format)</h2>
      <div class="grid grid-3">
        <figure>
          <ib-img
            :src="demoPath"
            :img-params="{ operation: 'width', width: 280, options: 'format:auto' }"
            sizes="280px"
            width="280"
            height="200"
            alt="Width format:auto"
          />
          <figcaption>width 280 + format:auto</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            :img-params="{ operation: 'width', width: 280, options: 'blur:1' }"
            sizes="280px"
            width="280"
            height="200"
            alt="Width blur"
          />
          <figcaption>width 280 + blur:1</figcaption>
        </figure>
        <figure>
          <ib-img
            :src="demoPath"
            :img-params="{ operation: 'width', width: 280, options: 'grayscale:true' }"
            sizes="280px"
            width="280"
            height="200"
            alt="Width grayscale"
          />
          <figcaption>width 280 + grayscale</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>Different src paths</h2>
      <p>Same component, different <code>src</code> (paths relative to your ImageBoss source).</p>
      <div class="grid grid-2">
        <figure>
          <ib-img
            src="/examples/02.jpg"
            fixed
            :width="180"
            :height="180"
            :img-params="{ operation: 'cover', width: 180, height: 180 }"
            alt="Example 02"
          />
          <figcaption>src="/examples/02.jpg"</figcaption>
        </figure>
        <figure>
          <ib-img
            src="/examples/01.jpg"
            fixed
            :width="180"
            :height="180"
            :img-params="{ operation: 'cover', width: 180, height: 180 }"
            alt="Example 01"
          />
          <figcaption>src="/examples/01.jpg"</figcaption>
        </figure>
      </div>
    </section>

    <section>
      <h2>IbPicture + IbSource</h2>
      <ib-picture>
        <ib-source
          :src="demoPath"
          :img-params="{ operation: 'width', width: 800 }"
          media="(min-width: 800px)"
        />
        <ib-source
          :src="demoPath"
          :img-params="{ operation: 'width', width: 400 }"
          media="(min-width: 400px)"
        />
        <ib-img
          :src="demoPath"
          :img-params="{ operation: 'width', width: 200 }"
          alt="Picture fallback"
        />
      </ib-picture>
    </section>

    <section>
      <h2>buildUrl() / buildUrlObject()</h2>
      <p class="url-line">cover: {{ buildUrl(demoPath, { operation: 'cover', width: 300, height: 300 }) }}</p>
      <p class="url-line">cover + blur: {{ buildUrl(demoPath, { operation: 'cover', width: 300, height: 300, options: 'blur:2' }) }}</p>
      <p class="url-line">width + options: {{ buildUrl(demoPath, { operation: 'width', width: 500, options: 'format:auto' }) }}</p>
      <p class="url-line">UrlObject src: {{ buildUrlObject(demoPath, { operation: 'width', width: 500 }).src }}</p>
    </section>
  </div>
</template>

<style scoped>
.playground {
  font-family: system-ui, sans-serif;
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem;
}
h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
h2 { font-size: 1.1rem; margin: 2rem 0 0.75rem; color: #333; }
p { color: #666; margin: 0.25rem 0; }
code { background: #eee; padding: 0.2em 0.4em; border-radius: 4px; font-size: 0.9em; }
section {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}
section img {
  max-width: 100%;
  height: auto;
  display: block;
}
.grid {
  display: grid;
  gap: 1rem;
  margin-top: 0.5rem;
}
.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
@media (max-width: 520px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}
figure {
  margin: 0;
  text-align: center;
}
figcaption {
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.5rem;
}
.url-line {
  word-break: break-all;
  font-size: 0.8rem;
}
.srcset-line {
  line-height: 1.6;
}
</style>
