// The workflow composes shared UI. Question and result semantics stay here.
import {normalizeSpec, previews, choicesFor} from './model.mjs';
import {snapshot, restoreDraft} from './transport.mjs';
import {element} from '../../fungi-ui/assets/dom.mjs';
import {createNotes} from '../../fungi-ui/assets/notes.mjs';
import {createPreview} from '../../fungi-ui/assets/preview.mjs';
import {createComments} from '../../fungi-ui/assets/comments.mjs';
import {createRichContent} from '../../fungi-ui/assets/rich-content.mjs';
import {button, createField, createChoice, createChoiceCard, createFeedbackControls} from '../../fungi-ui/assets/controls.mjs';
import {createFeedback} from '../../fungi-ui/assets/feedback.mjs';

const form = document.getElementById('questions'), controls = createFeedbackControls();
form.append(controls.actions, controls.status, controls.message);

function frame(preview, settings) {
  const shell = createPreview({preview, ...settings});
  if (preview.minWidth) {
    // Keep the frame and region overlay in the same coordinate system.
    shell.querySelector('.preview-stage').style.minWidth = preview.minWidth + 'px';
    shell.classList.add('scroll-preview');
    const hint = element('div', 'Scroll sideways to see the full design', 'hint scroll-hint');
    hint.hidden = true;
    shell.prepend(hint);
    shell.setAttribute('role', 'region');
    shell.setAttribute('aria-label', settings.label);
    new ResizeObserver(() => {
      hint.hidden = shell.clientWidth >= preview.minWidth;
      shell.tabIndex = hint.hidden ? -1 : 0;
    }).observe(shell);
  }
  return shell;
}

function renderChoices(q, answer, changed, preview, minWidth) {
  const visual = q.options.some(o => o.preview);
  const choices = element('div', undefined, visual ? 'choices visual-choices' : 'choices');
  if (minWidth && !visual) {
    choices.classList.add('choice-columns');
    choices.style.setProperty('--choice-width', minWidth + 'px');
  }
  const clear = button('Clear selection', {className: 'quiet clear-selection'});
  for (const option of choicesFor(q)) {
    const choice = createChoice({
      type: q.selection === 'multiple' ? 'checkbox' : 'radio',
      name: q.id, value: option.id, label: option.label, recommendation: option.recommendation,
      checked: answer.choiceIds.includes(option.id),
      onChange(checked) {
        answer.choiceIds = q.selection === 'single' ? [option.id] :
          checked ? [...answer.choiceIds, option.id] : answer.choiceIds.filter(id => id !== option.id);
        clear.hidden = !answer.choiceIds.length;
        changed();
      }
    });
    if (option.preview) {
      const select = () => choice.input.click();
      choices.append(createChoiceCard({
        control: choice.element, preview: preview(option.preview, 'option-' + option.id, select, option.label), onSelect: select
      }));
    } else choices.append(choice.element);
  }
  clear.hidden = !answer.choiceIds.length;
  clear.addEventListener('click', () => {
    const chosen = choices.querySelector('input:checked');
    answer.choiceIds = [];
    choices.querySelectorAll('input').forEach(input => input.checked = false);
    clear.hidden = true;
    changed();
    chosen?.focus();
  });

  const group = element('div', undefined, 'choice-group');
  if (q.selection === 'multiple') group.append(element('p', 'Select all that apply.', 'hint'));
  group.append(choices, clear);
  return group;
}

// The original questions shorthand uses the same controls in its familiar order.
function defaultBody(q) {
  const blocks = [];
  if (q.preview) blocks.push({type: 'preview'});
  if (q.context.trim()) blocks.push({type: 'markdown', text: q.context});
  if (q.recommendation) blocks.push({type: 'recommendation', text: q.recommendation});
  if (q.options.length) blocks.push({type: 'choices'});
  blocks.push({type: 'notes'});
  return blocks;
}

async function start() {
  const ready = await fungi.ready(), spec = normalizeSpec(ready.input);
  const projectName = typeof ready.input.projectName === 'string' ? ready.input.projectName : '';
  document.getElementById('project-name').textContent = projectName || spec.title;
  document.getElementById('title').textContent = projectName ? spec.title : '';
  document.title = [projectName, spec.title].filter(Boolean).join(' — ');
  const draft = await restoreDraft(ready.draft, ready.attachments, spec);
  const answers = draft ?? spec.questions.map(q => ({questionId: q.id, selection: q.selection, choiceIds: [], notes: ''}));
  let feedback;
  const changed = () => feedback?.changed();
  const notes = createNotes({
    values: () => answers.flatMap(a => [a, ...(a.comments ?? [])]),
    limits: {fileBytes: ready.limits.artifactBytes, totalBytes: ready.limits.totalArtifactBytes}, onChange: changed
  });

  function renderQuestion({index, blocks, numbered}) {
    const q = spec.questions[index], answer = answers[index];
    const prompt = q.prompt ? (numbered ? q.number + '. ' : '') + q.prompt : 'Review ' + q.number;
    const field = createField(prompt + (q.required ? ' · Required' : ''));
    const comments = createComments({
      id: q.id, previews: previews(q), value: answer, notes, onChange: changed,
      labels: Object.fromEntries(q.options.map(o => ['option-' + o.id, o.label]))
    });
    const preview = (value, key, onSelect, label = prompt) => frame(value, {
      label: label + ' preview', state: answer.states?.[key], onSelect,
      onState(value) { answer.states ??= {}; answer.states[key] = value; changed(); },
      onRegion: (region, state) => comments.add(key, region, state),
      commentable: key === 'main' && (!!spec.layout || !q.options.length)
    });
    function control(block) {
      if (block.type === 'preview') {
        const group = element('div', undefined, 'review');
        group.append(preview(q.preview, 'main'), comments.box);
        return group;
      }
      if (block.type === 'choices') return renderChoices(q, answer, changed, preview, block.minWidth);
      if (block.type !== 'notes') throw new Error('Unsupported control ' + block.type);
      const group = element('div', undefined, 'notes-group');
      const label = block.label ?? 'Notes';
      const editor = notes.createEditor({id: 'notes-' + q.id, label: label + ' for ' + prompt, value: answer});
      if (block.compact ?? !!q.options.length) editor.notes.classList.add('compact');
      if (q.options.length || block.label || !spec.layout || blocks.length > 1) group.append(element('div', label, 'notes-label'));
      group.append(editor.notes, editor.error);
      return group;
    }
    field.append(render(blocks, control));
    if (!q.preview && answer.comments.length) field.append(comments.box);
    return field;
  }

  function render(blocks, control, container = {type: 'stack'}) {
    const group = element('div', undefined, 'form-' + container.type);
    if (container.minWidth) group.style.setProperty('--column-width', container.minWidth + 'px');
    for (const block of blocks) {
      switch (block.type) {
        case 'columns': case 'stack': group.append(render(block.blocks, control, block)); break;
        case 'heading': group.append(element('h2', block.text, 'section-heading')); break;
        case 'divider': group.append(element('hr')); break;
        case 'markdown':
          group.append(createRichContent(block.text, {images: !!spec.layout}));
          break;
        case 'recommendation': group.append(element('p', 'Recommended: ' + block.text, 'recommendation')); break;
        case 'visual': group.append(frame(block.preview, {label: block.label ?? 'Illustration', readOnly: true})); break;
        case 'question': group.append(renderQuestion(block)); break;
        default: group.append(control(block));
      }
    }
    return group;
  }

  const layout = spec.layout ?? spec.questions.map((q, index) => ({
    type: 'question', index, numbered: true, blocks: defaultBody(q)
  }));
  const body = render(layout);
  body.classList.add('form-body');
  form.insertBefore(body, controls.actions);
  feedback = createFeedback({
    form, controls, ready: () => notes.ready(), restored: !!draft,
    snapshot: submitted => snapshot(spec, answers, ready.limits, submitted)
  });
}
start().catch(error => {
  controls.message.textContent = error.message;
  controls.message.hidden = false;
  controls.submit.disabled = true;
});
