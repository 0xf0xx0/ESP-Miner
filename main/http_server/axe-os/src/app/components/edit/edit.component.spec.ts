import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditComponent } from './edit.component';
import { provideHttpClient } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { provideRouter } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { DISABLE_RESTART_CONFIRMATION } from 'src/app/local-storage.service';
import { SystemApiService } from 'src/app/services/system.service';
import { of } from 'rxjs';

describe('EditComponent', () => {
  let component: EditComponent;
  let fixture: ComponentFixture<EditComponent>;

  beforeEach(() => {
    localStorage.removeItem(DISABLE_RESTART_CONFIRMATION);

    TestBed.configureTestingModule({
      imports: [EditComponent],
      providers: [provideHttpClient(), provideToastr(), provideRouter([])]
    });
    fixture = TestBed.createComponent(EditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('marks the form dirty and saves the restart confirmation preference on Save', () => {
    const updateSystem = spyOn(TestBed.inject(SystemApiService), 'updateSystem').and.returnValue(of(null));
    component.form = new FormGroup({
      disableRestartConfirmation: new FormControl(false)
    });
    const control = component.form.controls['disableRestartConfirmation'];

    control.setValue(true);
    control.markAsDirty();

    expect(component.form.dirty).toBeTrue();
    expect(localStorage.getItem(DISABLE_RESTART_CONFIRMATION)).toBeNull();

    component.updateSystem();

    expect(localStorage.getItem(DISABLE_RESTART_CONFIRMATION)).toBe('true');
    expect(updateSystem).toHaveBeenCalledWith('', {});
    expect(component.savedChanges).toBeFalse();
  });

  it('should not offer the fixed ST7789 display as a selectable option', () => {
    expect(component.displays).not.toContain('ST7789 (320x170)');
  });

  it('should treat a fixed ST7789 display as non-configurable', () => {
    component.form = new FormGroup({
      display: new FormControl('ST7789 (320x170)')
    });

    expect(component.isDisplayConfigurable).toBeFalse();
  });
});
