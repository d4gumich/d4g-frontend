<script>
  import { base } from "$app/paths";
  import Navbar from "$lib/components/navbar.svelte";

  const currentPage = "careers";
</script>

<svelte:head>
  <title>Careers | Data4Good</title>
  <meta
    name="description"
    content="Learn about volunteering with Data4Good and how to get involved."
  />
</svelte:head>

<Navbar {currentPage} />

<main class="careers-page">
  <header class="intro-card">
    <p class="eyebrow">Join our team</p>
    <h1>Volunteer with Data4Good</h1>
    <p>
      We are always looking for students and professionals who want to make a
      difference in the nonprofit space. These are unpaid volunteer roles. You
      will join a small team, start with an orientation, and be matched to a
      project that fits your skills and interests.
    </p>
  </header>

  <section class="info-card" aria-labelledby="expect-heading">
    <h2 id="expect-heading">What to expect</h2>
    <ul>
      <li>
        <strong>Commitment:</strong> Weekly hours and term length are discussed
        during the application process. Hours are flexible and done remotely.
        This can average to around 6-8 hours per week during the school year,
        while Summer internship hours range from 12-40 hours a week.
      </li>
      <li>
        <strong>What you get:</strong> Hands-on experience with real tools for
        nonprofits, a team to learn with, and work you can share in your
        portfolio.
      </li>
      <li>
        <strong>Where you start:</strong> Most new volunteers begin on an
        existing project with support from a team lead. After orientation,
        projects ready for a new team may also be assigned to a group.
      </li>
    </ul>
  </section>

  <section class="info-card" aria-labelledby="process-heading">
    <h2 id="process-heading">How it works</h2>
    <ol>
      <li>
        Complete the short
        <a
          href="https://forms.gle/yXUSmMMMhYiSkmULA"
          target="_blank"
          rel="noopener noreferrer">application form</a
        >. It asks whether you are open to an unpaid volunteer position.
      </li>
      <li>We review every application personally and follow up about next steps.</li>
      <li>Selected applicants are invited to a short conversation.</li>
      <li>New members join an orientation and are matched to a project.</li>
    </ol>
    <p>
      Because we are a small team, we bring people on in groups. If we cannot
      place you right away, we will keep you on a waiting list for the next
      group.
    </p>
  </section>

  <section class="info-card next-step" id="next-step" aria-labelledby="next-heading">
    <h2 id="next-heading">Next steps</h2>
    <p>
      See what we’re working on in
      <a href={`${base}/joinus`}>our projects</a> before you apply.
    </p>
    <p>
      Ready to get involved? Complete the
      <a
        href="https://forms.gle/yXUSmMMMhYiSkmULA"
        target="_blank"
        rel="noopener noreferrer">application form</a
      >. Reach out with any further questions to
      <a href="mailto:d4gcenter@gmail.com">d4gcenter@gmail.com</a>.
    </p>
  </section>
</main>

<style>
  .careers-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    width: 100%;
    padding: 2rem 1.5rem 5rem;
    color: var(--text-color-main);
    box-sizing: border-box;
  }

  .intro-card,
  .info-card {
    width: min(100%, 980px);
    padding: 2rem 2.5rem;
    border: 1px solid rgba(35, 35, 35, 0.22);
    border-radius: 1rem;
    background: var(--background-color-light);
    box-sizing: border-box;
  }

  .intro-card {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
  }

  .eyebrow {
    margin: 0 0 0.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1,
  h2 {
    width: fit-content;
    margin: 0 0 1.25rem;
    color: var(--text-color-main);
    font-family: "Work Sans", sans-serif;
    font-weight: 500;
    text-decoration: underline rgba(227, 184, 120, 1) 3px;
    text-underline-offset: 0.35em;
  }

  h1 {
    font-size: clamp(2rem, 5vw, 3rem);
  }

  h2 {
    font-size: clamp(1.5rem, 3vw, 2rem);
  }

  p,
  li {
    color: var(--text-color-main);
    font-family: "Open Sans", sans-serif;
    font-size: 1.05rem;
    line-height: 1.7;
  }

  .intro-card p:last-child,
  .info-card p:last-child {
    margin-bottom: 0;
  }

  ul,
  ol {
    margin: 0;
    padding-left: 1.5rem;
  }

  li + li {
    margin-top: 0.75rem;
  }

  .info-card > p {
    margin-top: 1rem;
  }

  a {
    color: var(--text-color-main);
    text-decoration: underline rgba(227, 184, 120, 1) 2px;
    text-underline-offset: 0.25em;
  }

  a:hover {
    text-decoration-thickness: 3px;
  }

  @media (max-width: 640px) {
    .careers-page {
      gap: 1rem;
      padding: 1rem 1rem 3rem;
    }

    .intro-card,
    .info-card {
      padding: 1.5rem;
    }

    p,
    li {
      font-size: 1rem;
    }
  }
</style>
