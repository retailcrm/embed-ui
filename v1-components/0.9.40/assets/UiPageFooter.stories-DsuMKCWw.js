import{d,c as l}from"./createRemoteStoryRender-B5D9MJlq.js";import{u as c,j as e}from"./index--NS8aRDR.js";import{A as p}from"./blocks-ze_VIMXU.js";import"./iframe-DU_1NTsS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BII7ZWOC.js";import"./UiAlert-aVWg85HM.js";import"./UiTransition-Bxw5x8mW.js";import"./checkmark-circle-outlined-V7Vt_wKA.js";import"./clear-BgJvX7XU.js";import"./info-outlined-9vbkbc7J.js";import"./UiAddButton-gHLnUFCl.js";import"./UiAvatar-DlApRMzf.js";import"./UiImage-CZLTVpaS.js";import"./predicate-ClulhfEu.js";import"./UiAvatarList-CuyF-fRa.js";import"./UiButton-q_TFQ0r1.js";import"./render-CMSftop4.js";import"./composables-DhcV5Q9W.js";import"./UiCalendar-BVW0-IO0.js";import"./chevron-right-CXVzhelm.js";import"./plugin-C0-nLRiM.js";import"./index-BAxMPZdI.js";import"./UiCheckbox-B0UQjq_t.js";import"./done-Ca7i6z2g.js";import"./utils-BqzVSXwn.js";import"./UiCollapse-BpP9n2BY.js";import"./UiCollapseGroup-Dfi3-R1A.js";import"./UiCopyButton-CfbTgZ-h.js";import"./UiTooltip-Biw_V5O5.js";import"./UiPopper-fZEQo8jo.js";import"./UiDate-DJ7jYF2S.js";import"./ru-55T9KeM5.js";import"./UiDatePicker-BF2s5De8.js";import"./UiTextbox-C1D_jwv8.js";import"./UiMenuItem-Cs8xgDya.js";import"./UiScrollBox-CO4fa3eE.js";import"./UiError-Viuxh-Pt.js";import"./UiInfobox-eFvWUKLL.js";import"./UiLink-Bnshyf_B.js";import"./UiYandexMap-DKVE4StK.js";import"./add-DDYFXDhq.js";import"./caret-down-BeyHOCgF.js";import"./UiPopperTarget-pdUnlWYz.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./delete-outlined-Cm2ajV0x.js";import"./uid-bQbZrJae.js";import"./UiModalWindow-Bb4e-jAk.js";import"./UiRadio-BLQhZTi5.js";import"./UiSkeleton-DrknlzaJ.js";import"./UiSlider-CV3PuVUj.js";import"./UiSwitch-BFCjv6ln.js";import"./UiTag-Bb6MJgDy.js";import"./UiTimePicker-DW1a_V_-.js";import"./UiToggleButton-BMDq2Sif.js";import"./UiToolbarButton-nbd7-LYI.js";import"./UiToolbarLink-DaxKQVEf.js";import"./index-ucRWopd3.js";const m="UiPageFooter",h=d(m,[],["actions","aside"]),u="_container_eckxg_1",s={container:u,delete:"_delete_eckxg_8"};function x(r){return new Worker(""+new URL("UiPageFooter.remote-Bz0el629.js",import.meta.url).href,{name:r?.name})}function a(r){const o={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...c(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o.h1,{id:"uipagefooter",children:"UiPageFooter"}),`
`,e.jsxs(o.p,{children:[e.jsx(o.code,{children:"UiPageFooter"}),` - нижняя панель действий для embed-страниц JS API.
Компонент отвечает только за внешний вид и раскладку футера; фиксацию к нижней границе окна или области содержимого должна выполнять страница CRM.`]}),`
`,e.jsx(o.h2,{id:"когда-использовать",children:"Когда использовать"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsx(o.li,{children:"на отдельной странице JS-модуля есть основное действие сохранения;"}),`
`,e.jsx(o.li,{children:"рядом нужно показать вторичное действие, например «Сохранить и выйти»;"}),`
`,e.jsx(o.li,{children:"справа нужно отделить опасное действие, например удаление."}),`
`]}),`
`,e.jsx(o.h2,{id:"пример",children:"Пример"}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-html",children:`<template>
    <UiPageFooter>
        <template #actions>
            <UiButton variant="success" @click="save">
                Сохранить
            </UiButton>

            <UiButton appearance="secondary" @click="saveAndExit">
                Сохранить и выйти
            </UiButton>
        </template>

        <template #aside>
            <UiButton
                aria-label="Удалить"
                appearance="tertiary"
                variant="danger"
                @click="remove"
            >
                <IconDelete aria-hidden="true" />
            </UiButton>
        </template>
    </UiPageFooter>
</template>

<script lang="ts" setup>
import IconDelete from '@retailcrm/embed-ui-v1-components/assets/sprites/ui/delete-outlined.svg'
import {
  UiButton,
  UiPageFooter,
} from '@retailcrm/embed-ui-v1-components/remote'

const save = () => {}
const saveAndExit = () => {}
const remove = () => {}
<\/script>
`})}),`
`,e.jsx(o.h2,{id:"слоты",children:"Слоты"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsxs(o.li,{children:[e.jsx(o.code,{children:"actions"})," - основные действия слева."]}),`
`,e.jsxs(o.li,{children:[e.jsx(o.code,{children:"aside"})," - отделенная зона справа, обычно для опасного или второстепенного одиночного действия."]}),`
`]}),`
`,e.jsx(o.h2,{id:"поведение",children:"Поведение"}),`
`,e.jsxs(o.p,{children:[e.jsx(o.code,{children:"UiPageFooter"})," не создает кнопки самостоятельно. Для состояний ",e.jsx(o.code,{children:"disabled"}),", ",e.jsx(o.code,{children:"locked"}),", обработчиков клика и иконок передавайте внутрь слотов обычные ",e.jsx(o.code,{children:"UiButton"}),"."]}),`
`,e.jsx(o.h2,{id:"размещение-на-странице",children:"Размещение на странице"}),`
`,e.jsxs(o.p,{children:[e.jsx(o.code,{children:"UiPageFooter"})," рендерится как обычный ",e.jsx(o.code,{children:"footer"})," в месте вызова и не фиксируется у нижней границы окна самостоятельно."]}),`
`,e.jsxs(o.p,{children:["CRM может переопределять layout-свойства корневого класса ",e.jsx(o.code,{children:".ui-v1-page-footer"}),", чтобы поставить футер в нужное место страницы: например задать ",e.jsx(o.code,{children:"position"}),", отступы от бокового меню, ",e.jsx(o.code,{children:"z-index"})," и transition при изменении CRM layout."]}),`
`,e.jsxs(o.p,{children:["Эти правила должны оставаться на стороне CRM, потому что зависят от shell-структуры страницы. Внутренние элементы ",e.jsx(o.code,{children:".ui-v1-page-footer__actions"})," и ",e.jsx(o.code,{children:".ui-v1-page-footer__aside"})," не следует переопределять для размещения футера: они отвечают только за раскладку содержимого внутри компонента."]}),`
`,e.jsx(o.h2,{id:"api",children:"API"}),`
`,e.jsx(p,{})]})}function j(r={}){const{wrapper:o}={...c(),...r.components};return o?e.jsx(o,{...r,children:e.jsx(a,{...r})}):a(r)}const be={title:"Components/UiPageFooter",component:h,argTypes:{disabled:{control:"boolean"},locked:{control:"boolean"},showAside:{control:"boolean"},showSecondary:{control:"boolean"},styles:{control:!1}},render:l({worker:x}),parameters:{docs:{page:j},layout:"padded"}},n={args:{disabled:!1,locked:!1,showAside:!0,showSecondary:!0,styles:s}},t={args:{showAside:!1,showSecondary:!1,styles:s}},i={args:{disabled:!0,showAside:!0,showSecondary:!0,styles:s}},we=["Sandbox","PrimaryOnly","Disabled"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    locked: false,
    showAside: true,
    showSecondary: true,
    styles
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    showAside: false,
    showSecondary: false,
    styles
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    showAside: true,
    showSecondary: true,
    styles
  }
}`,...i.parameters?.docs?.source}}};export{i as Disabled,t as PrimaryOnly,n as Sandbox,we as __namedExportsOrder,be as default};
