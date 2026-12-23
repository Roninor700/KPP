; !Самостійно: користувач сам обирає, чи створювати ярлики
; (на робочому столі та в меню Пуск) під час встановлення.
; Підключається через "nsis.include" у package.json.

!ifndef BUILD_UNINSTALLER
  !include nsDialogs.nsh
  !include LogicLib.nsh

  Var DesktopCheckbox
  Var StartMenuCheckbox
  Var WantDesktop
  Var WantStartMenu

  ; Додаткова сторінка інсталятора — після вибору каталогу встановлення
  !macro customPageAfterChangeDir
    Page custom ShortcutsPageCreate ShortcutsPageLeave
  !macroend

  Function ShortcutsPageCreate
    ; Заголовок сторінки (як MUI_HEADER_TEXT, але без залежності від MUI2)
    GetDlgItem $1 $HWNDPARENT 1037
    SendMessage $1 ${WM_SETTEXT} 0 "STR:Ярлики програми"
    GetDlgItem $1 $HWNDPARENT 1038
    SendMessage $1 ${WM_SETTEXT} 0 "STR:Оберіть, де створити ярлики ${PRODUCT_NAME}."
    nsDialogs::Create 1018
    Pop $0
    ${If} $0 == error
      Abort
    ${EndIf}

    ${NSD_CreateLabel} 0 0 100% 24u "Оберіть, які ярлики створити для програми ${PRODUCT_NAME}:"
    Pop $0

    ${NSD_CreateCheckbox} 10u 30u 100% 12u "Створити ярлик на робочому столі"
    Pop $DesktopCheckbox
    ${NSD_Check} $DesktopCheckbox

    ${NSD_CreateCheckbox} 10u 48u 100% 12u "Додати ярлик у меню Пуск"
    Pop $StartMenuCheckbox
    ${NSD_Check} $StartMenuCheckbox

    nsDialogs::Show
  FunctionEnd

  Function ShortcutsPageLeave
    ${NSD_GetState} $DesktopCheckbox $WantDesktop
    ${NSD_GetState} $StartMenuCheckbox $WantStartMenu
  FunctionEnd

  ; Виконується після копіювання файлів
  !macro customInstall
    ${If} ${Silent}
      StrCpy $WantDesktop ${BST_CHECKED}
      StrCpy $WantStartMenu ${BST_CHECKED}
    ${EndIf}
    ${If} $WantDesktop == ${BST_CHECKED}
      CreateShortCut "$DESKTOP\${PRODUCT_NAME}.lnk" "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
    ${EndIf}
    ${If} $WantStartMenu == ${BST_CHECKED}
      CreateShortCut "$SMPROGRAMS\${PRODUCT_NAME}.lnk" "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
    ${EndIf}
  !macroend
!endif

; Видалення ярликів під час деінсталяції
!macro customUnInstall
  Delete "$DESKTOP\${PRODUCT_NAME}.lnk"
  Delete "$SMPROGRAMS\${PRODUCT_NAME}.lnk"
!macroend
