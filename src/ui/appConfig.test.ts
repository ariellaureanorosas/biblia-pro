import { afterEach, describe, expect, it, vi } from 'vitest';

const GUID = '123e4567-e89b-12d3-a456-426614174000';

async function loadPlan(config: unknown, manifest?: unknown) {
  vi.resetModules();
  vi.stubGlobal('window', { location: { href: 'http://localhost/plugin/' } });
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string) => {
      if (input.includes('/config.json')) {
        return { ok: true, status: 200, json: async () => config };
      }
      if (manifest) return { ok: true, status: 200, json: async () => manifest };
      return { ok: false, status: 404, json: async () => ({}) };
    }),
  );
  const { planFor } = await import('./appConfig');
  return planFor;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('planFor', () => {
  it('usa tema bundle, fundo e camada padrão do app', async () => {
    const planFor = await loadPlan({
      outputs: {
        virtual_outputs: [
          {
            themes: [{ assetType: 'bible', themeGuid: 'bundle:bible-classic' }],
            typeBackgrounds: {
              bible: { layer: 2, background: { path: `/assets/${GUID}.mp4`, kind: 'video' } },
            },
          },
        ],
      },
      layers: [{ name: 'Fundo' }, { name: 'Conteúdo', defaultForTypes: ['bible'] }],
    });

    const plan = await planFor(['0']);
    expect(plan.layer).toBe(1);
    expect(plan.themeTitles['0']).toContain('Clássico');
    expect(plan.backgrounds['0']?.layer).toBe(2);
    expect(plan.backgrounds['0']?.presentation).toMatchObject({
      asset: { type: 'backgroundVideo', guid: GUID, extension: '.mp4' },
    });
  });

  it('tema salvo vem do manifest; tema apagado cai no padrão', async () => {
    const config = {
      outputs: {
        virtual_outputs: [{ themes: [{ assetType: 'bible', themeGuid: GUID }] }],
      },
      layers: [{ name: 'Conteúdo' }],
    };
    const withManifest = await loadPlan(config, { title: 'Meu tema', elements: [] });
    expect((await withManifest(['0'])).themeTitles['0']).toBe('Meu tema');

    const withoutManifest = await loadPlan(config);
    expect((await withoutManifest(['0'])).themeTitles['0']).toContain('Padrão');
  });

  it('sem config de saída, usa padrão e fundo nulo', async () => {
    const planFor = await loadPlan({ layers: [] });
    const plan = await planFor(['0', '1']);
    expect(plan.layer).toBe(0);
    expect(plan.backgrounds['0']).toBeNull();
    expect(plan.themeTitles['1']).toContain('Padrão');
  });

  it('camada cai para "Conteúdo" e depois para a segunda camada', async () => {
    const byName = await loadPlan({ layers: [{ name: 'Fundo' }, { name: 'Conteúdo' }] });
    expect((await byName([])).layer).toBe(1);

    const fallback = await loadPlan({ layers: [{ name: 'A' }, { name: 'B' }, { name: 'C' }] });
    expect((await fallback([])).layer).toBe(1);
  });
});
